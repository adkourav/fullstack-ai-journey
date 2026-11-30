package RevisionCodes.Strings;

public class tempCodeRunnerFile {
    public static String Compress(String s) {
        if (s == null || s.isEmpty()) {
            return "";
        }

        StringBuilder result = new StringBuilder();
        for (int i = 0; i < s.length();) {
            char current = s.charAt(i);
            int count = 1;
            while (i + count < s.length() && s.charAt(i + count) == current) {
                count++;
            }
            result.append(current);
            if (count > 1) {
                result.append(count);
            }
            i += count;
        }
        return result.toString();
    }

    public static void main(String args[]) {
        String s = "aaaaaabbbbcdddd";
        System.out.print(Compress(s));
    }
}