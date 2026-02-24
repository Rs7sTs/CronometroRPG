namespace CronometroRPG.Models
{
    public class Personagem
    {
        public int Level { get; set; } = 1;
        public int XP { get; set; } = 0;
        public int XPProximoLevel { get; set; } = 100;

        public void GanharXP(int valor)
        {
            XP += valor;

            if (XP >= XPProximoLevel)
            {
                XP -= XPProximoLevel;
                Level++;
                XPProximoLevel += 50;
            }
        }
    }
}
