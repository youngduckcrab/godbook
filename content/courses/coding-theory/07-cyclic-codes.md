---
title: 순환 부호
summary: 좌표를 한 칸씩 돌려도 부호어인 선형 부호를 순환 부호라 하고, 단어를 Xⁿ − 1 로 나눈 나머지류로 옮겨 순환 부호가 몫환 F[X]/(Xⁿ − 1) 의 아이디얼과 일대일로 대응한다는 것을 보인다. 순환 부호마다 Xⁿ − 1 을 나누는 모닉 생성 다항식이 하나 있고, 부호어는 정확히 생성 다항식으로 나누어떨어지는 다항식의 단어이다. 순환 부호의 차원은 n − deg g 이고, 검사 다항식과 두 행렬(생성 행렬, 검사 행렬)을 계수로 적으며, 순환 부호의 개수를 Xⁿ − 1 의 인수분해로 센다.
concepts:
  - cyclic-shift-and-cyclic-code
  - vectors-as-residues-mod-xn-minus-one
  - cyclic-codes-are-ideals
  - generator-polynomial-of-cyclic-code
  - dimension-of-cyclic-code
  - check-polynomial-of-cyclic-code
  - matrices-of-cyclic-code
  - number-of-cyclic-codes
  - cyclic-code-examples
---

이 단원은 이 강의의 1·2단원과 다항식환과 체 강의(2단원 "다항식환", 3단원의 주 아이디얼 정역), 환론 2 강의 2단원의 [[correspondence-theorem-for-rings|환의 대응 정리]], 가군과 유클리드 정역 위의 구조 정리 강의의 [[basis-of-quotient-of-polynomial-ring|다항식환의 몫의 기저]]를 먼저 읽는다고 가정합니다.

[[cyclic-shift-and-cyclic-code|순환 자리옮김과 순환 부호]]는 단어 $(x_1, \dots, x_n)$을 $(x_n, x_1, \dots, x_{n-1})$로 보내는 순환 자리옮김 $\operatorname{cyc}$와, 이것으로 옮겨도 부호어인 선형 부호인 순환 부호를 정의합니다. $\operatorname{cyc}$는 해밍 무게와 해밍 거리를 지키는 동형사상이고, 순환 부호는 거꾸로 돌리는 것에도 닫혀 있습니다. 반복 부호와 합이 $0$인 부호는 순환 부호이고, 같은 단어들이 생성하는 선형 부호라도 체가 바뀌면 순환 부호인지가 달라질 수 있습니다.

[[vectors-as-residues-mod-xn-minus-one|단어와 Xⁿ − 1 로 나눈 나머지의 대응]]은 단어의 좌표를 $1, X, \dots, X^{n-1}$의 계수로 적은 다항식 $\operatorname{pol}(x)$와, 그것을 $X^n - 1$로 나눈 나머지류 $\lambda_n(x)$를 정의합니다. $\lambda_n$은 $F^n$에서 몫환 $\mathcal{R}_n = F[X]/(X^n - 1)F[X]$로의 선형 동형사상이고, 이 대응에서 순환 자리옮김은 $X$의 나머지류를 곱하는 것입니다. 이 강의는 $F^n$과 $\mathcal{R}_n$을 같은 것으로 보지 않고 늘 $\lambda_n$으로 옮깁니다.

[[cyclic-codes-are-ideals|순환 부호는 아이디얼이다]]는 $F^n$의 부분집합이 순환 부호인 것이 정확히 그 상이 $\mathcal{R}_n$의 아이디얼일 때라는 정리입니다. 선형이라는 것은 덧셈과 상수를 곱하는 것에, 순환이라는 것은 $X$를 곱하는 것에 닫혀 있다는 것이고, 둘을 합치면 아무 다항식을 곱하는 것에 닫혀 있습니다. 그래서 순환 부호와 $\mathcal{R}_n$의 아이디얼은 포함 관계를 지키며 일대일로 대응합니다.

[[generator-polynomial-of-cyclic-code|순환 부호의 생성 다항식]]은 그 아이디얼을 $F[X]$로 끌어올려 모닉 생성원을 잡습니다. 이 생성 다항식 $g$는 $X^n - 1$을 나누고, 단어가 부호어인 것은 정확히 그 다항식이 $g$로 나누어떨어질 때입니다. 영부호의 생성 다항식은 $X^n - 1$, 전체 공간의 것은 $1$이고, 상수항은 $0$이 아니며, 부호의 포함은 생성 다항식의 나누어떨어짐을 뒤집은 것입니다. 거꾸로 $X^n - 1$의 모닉 약수는 모두 어떤 순환 부호의 생성 다항식입니다.

[[dimension-of-cyclic-code|순환 부호의 차원]]은 생성 다항식이 $g$인 순환 부호의 차원이 $k = n - \deg g$라는 정리입니다. 부호어의 다항식은 정확히 $g$에 차수가 $k - 1$ 이하인 다항식을 곱한 것이어서, 길이 $k$인 단어 $a$를 $\operatorname{pol}(a)g$의 단어로 보내는 사상이 $F^k$에서 순환 부호로의 동형사상입니다. 순환 부호가 $\{0\}$이 아니면 $c_g$를 $0$번부터 $k - 1$번까지 자리옮김한 $k$개의 단어가 기저가 됩니다.

[[check-polynomial-of-cyclic-code|순환 부호의 검사 다항식]]은 $gh = X^n - 1$인 $h$를 검사 다항식이라 부릅니다. $h$는 차수가 $k$인 모닉 다항식이고, 단어가 부호어인 것은 정확히 $h\operatorname{pol}(x)$가 $X^n - 1$로 나누어떨어질 때, 곧 $\mathcal{R}_n$에서 $h$의 나머지류를 곱하면 $0$이 될 때입니다.

[[matrices-of-cyclic-code|순환 부호의 생성 행렬과 검사 행렬]]은 $g$의 계수를 열마다 한 칸씩 내려 적은 $n \times k$ 행렬 $G_C$와, $h$의 계수를 거꾸로 행마다 한 칸씩 밀어 적은 $(n - k) \times n$ 행렬 $H_C$를 정의하고, 이것이 2단원의 뜻의 생성 행렬과 검사 행렬임을 보입니다. 계수를 거꾸로 적는 것은 $h\operatorname{pol}(x)$의 가운데 계수들이 $0$이라는 조건을 행렬로 쓴 것입니다.

[[number-of-cyclic-codes|순환 부호의 개수]]는 순환 부호와 $X^n - 1$의 모닉 약수가 일대일로 대응한다는 것을 정리하고, $X^n - 1$이 서로 다른 모닉 기약 다항식의 거듭제곱의 곱으로 주어지면 순환 부호의 개수가 지수에 $1$을 더한 수들의 곱이라는 것을 보입니다.

[[cyclic-code-examples|순환 부호의 예]]는 길이 $7$인 이진 순환 부호 여덟 개를 늘어놓고, $X^3 + X + 1$이 생성하는 차원 $4$인 순환 부호의 부호어를 모두 적어 최소 거리가 $3$임을 셉니다. 길이 $6$에서는 최소 거리가 생성 다항식의 해밍 무게보다 작은 순환 부호를 봅니다.
