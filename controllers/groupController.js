// Import the models
const groupModel = require('../models/groupModel');
const userModel = require('../models/userModel');

exports.createGroup = async (req, res) => {
    try {
        const { id } = req.user;
        const { groupName, amount, contributionFrequency, payoutFrequency, description, totalMembers } = req.body;
        // Create the group data object
        const groupData = {
            groupName,
            amount,
            contributionFrequency,
            payoutFrequency,
            description,
            totalMembers
        }
        // Create an instance of the group
        const group = new groupModel(groupData);
        // Add the group owner's ID to the group
        group.groupOwnerId = id
        group.groupMembersId.push(id)

        // Save the changes to the database
        await group.save();

        // Send a success response
        res.status(201).json({
            message: 'Group created successfully',
            data: group
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.getGroupById  = async (req, res) => {
    try {
        const { id } = req.params;
        const group = await groupModel.findById(id).populate('groupMembersId', 'fullName _id email')
        if (!group) {
            return res.status(404).json({
                message: "Group not found"
            })
        }
        res.status(200).json({
            message: "Group retrieved successfully",
            data: group
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}