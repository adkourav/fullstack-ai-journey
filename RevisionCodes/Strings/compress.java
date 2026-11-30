package RevisionCodes.Strings;

public class compress {
    
    public static String Compress(String s){

        String sol = "";
        int count = 0 ; 

        for(int i = 0 ; i < s.length() ; i++){

            if(i+1 < s.length() && s.charAt(i) == s.charAt(i+1)){
               
                count++;

            }
            else{
                sol = sol + s.charAt(i);

                if(count > 1){
                    sol = sol+count;
                }
                count = 1;
            }
        }
        return sol ; 
    }

    public static void main(String args[]){
        String s = "aaaaaabbbbcdddd";

        String comp = Compress(s);
        System.out.print(comp);
    }
}
