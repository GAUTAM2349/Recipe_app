const userRepo = require("../repositories/userRepo");



class UserService{

    async getProfile(id,attributes){
        const data = await userRepo.getUser(id, attributes);
        return data ?? null;
    }

    async updateProfile(id,{name, bio, profile_picture}){
        await userRepo.updateUser(id,{name, bio, profile_picture});
    }

    async getFollowersCount(id){
        const count = await userRepo.getFollowersCount(user.id);
        return count;
    }

    async getFollowingsCount()
    
}