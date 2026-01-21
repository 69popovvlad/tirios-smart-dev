// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract Contract {
    struct Property {
        uint256 price;
        bool active;
    }

    mapping(uint256 => Property) private properties;

    event PropertyRegistered(uint256 indexed propertyId, uint256 price);
    event PropertyActiveChanged(uint256 indexed propertyId, bool active);

    function registerProperty(uint256 propertyId, uint256 price) external {
        require(properties[propertyId].price == 0, "Already exists");

        properties[propertyId] = Property({price: price, active: true});

        emit PropertyRegistered(propertyId, price);
    }

    function getProperty(
        uint256 propertyId
    ) external view returns (uint256 price, bool active) {
        Property memory property = properties[propertyId];

        require(property.price != 0, "Not found");

        return (property.price, property.active);
    }

    function setPropertyActive(uint256 propertyId, bool active) external {
        Property storage property = properties[propertyId];

        require(property.price != 0, "Not found");

        property.active = active;

        emit PropertyActiveChanged(propertyId, active);
    }
}
