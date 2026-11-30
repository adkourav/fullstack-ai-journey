package RevisionCodes.Arrays;

public class daigonalsum {
    
    public static boolean idaigonalsum (int[][] matrix){
        int n = matrix.length;

        int mainsum = 0 ;
        int antisum = 0 ; 

        for(int i = 0 ; i < n ; i++){

            mainsum += matrix[i][i];    
            antisum += matrix[i][n-1-i];
            
        }
        return mainsum == antisum ;
    }
    public static void main(String args[]){
        int [][] matrix = {{1,2,3},
                           {4,5,6},
                           {7,8,9}};

        System.out.println(idaigonalsum(matrix));               
    }
}
