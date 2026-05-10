import Link from "next/link";

interface EventoCardProps {
  id: string;
  nome: string;
  descricao: string;
  dataInicio: Date;
  banner?: string | null;
}

export function EventoCard({ id, nome, descricao, dataInicio, banner }: EventoCardProps) {
  const meses = ['JAN', 'FEV', 'MAR', 'ABR', 'MAI', 'JUN', 'JUL', 'AGO', 'SET', 'OUT', 'NOV', 'DEZ'];
  const date = new Date(dataInicio);
  const mes = meses[date.getMonth()];
  const dia = date.getDate().toString().padStart(2, '0');

  const defaultImage = 'https://codia-f2c.s3.us-west-1.amazonaws.com/image/2026-04-13/CLF0fRAJs4.png';
  const bgImage = banner || defaultImage;

  return (
    <Link href={`/eventos/${id}`}>
      <div 
        className="w-[343.047px] h-[334.518px] bg-cover bg-no-repeat relative z-[47] cursor-pointer hover:scale-[1.02] transition-transform" 
        style={{ backgroundImage: `url("${bgImage}")` }}
      >
        <div className="w-[265px] h-[109px] text-[0px] absolute top-[205px] left-[72.002px] z-[49]">
          <span className="flex w-[241.649px] h-[45.487px] justify-start items-start font-['DM_Sans'] text-[16px] font-bold leading-[24px] text-[#000] relative text-left z-[48] mt-0 mr-0 mb-0 ml-[0.02px]">
            {nome}
          </span>
          <span className="flex w-[265px] h-[62px] justify-start items-start font-['DM_Sans'] text-[14px] font-normal leading-[21px] text-[#6a6a6a] relative text-left z-[49] mt-[1.513px] mr-0 mb-0 ml-0">
            {descricao}
          </span>
        </div>
        <div className="w-[31.113px] h-[48.094px] text-[0px] absolute top-[206.895px] left-[23.889px] z-[52]">
          <span className="flex w-[30.83px] h-[15.162px] justify-center items-start font-['DM_Sans'] text-[11.37172794342041px] font-bold leading-[14.806px] text-[#3d37f1] relative text-center whitespace-nowrap z-[51] mt-0 mr-0 mb-0 ml-0">
            {mes}
          </span>
          <span className="block h-[37px] font-['DM_Sans'] text-[28.429319381713867px] font-bold leading-[37px] text-[#000] relative text-left whitespace-nowrap z-[52] mt-[-4.069px] mr-0 mb-0 ml-[2.113px]">
            {dia}
          </span>
        </div>
      </div>
    </Link>
  );
}
