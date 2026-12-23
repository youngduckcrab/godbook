---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "4.16 Problems, Problem 4.50 (p.63) — 문제 '(4, 2) 를 한 점의 안정자로 제한하고 S₇ 로 유도하기'와 같은 규칙(칸 하나를 뗀 그림과 붙인 그림으로 제한과 유도를 적기). 출처는 일반 규칙을 증명하게 하고, 이 문제는 분할 하나에서 차원까지 셈한다"
  - ref: singh-representation-theory-of-finite-groups
    loc: "19장, Exercise 19.7 (p.89–90) — 문제 '(4, 2) 를 한 점의 안정자로 제한하고 S₇ 로 유도하기'와 같은 종류(대칭군의 기약 지표를 한 글자 큰 대칭군으로 유도해 분해하기). 출처는 S₃ 의 2차원 기약 지표를 S₄ 로 유도한다"
added: 2026-12-23
---

:::exercise[(4, 2) 를 한 점의 안정자로 제한하고 S₇ 로 유도하기]
$\lambda = (4, 2)$라 하자.

1. $H = \{\sigma \in S_6 : \sigma(6) = 6\}$이고 $r : H \to S_5$는 $\{1, \dots, 5\}$로 제한하는 동형사상이다. $S^\lambda$를 $H$로 제한한 표현을 $r^{*}S^\nu$의 직합으로 나타내고 $f^\lambda$를 구하라.
2. $H' = \{\sigma \in S_7 : \sigma(7) = 7\}$이고 $r' : H' \to S_6$은 $\{1, \dots, 6\}$으로 제한하는 동형사상이다. $\operatorname{Ind}_{H'}^{S_7} r'^{*}S^\lambda$를 슈페히트 표현의 직합으로 나타내고, 나오는 세 표현의 차원을 모두 구하라.
:::

:::solution
1. $\lambda_1 = 4 > \lambda_2 = 2 > \lambda_3 = 0$이므로 [[young-diagram|영 그림과 켤레 분할]]의 (4)에 의해 떼어 낼 수 있는 칸은 $(1, 4)$와 $(2, 2)$이고, 남는 분할은 $(3, 2)$와 $(4, 1)$이다. [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]의 (3)에 의해 $S^{(4, 2)}$를 $H$로 제한한 표현은 $r^{*}S^{(3, 2)} \oplus r^{*}S^{(4, 1)}$과 동형이다. [[standard-young-tableau|표준 영 타블로와 그 개수]]의 (2)의 (iii)과 (6)에서 $f^{(4, 2)} = 5 + 4 = 9$이다.

2. 영 그림과 켤레 분할의 (6)에 의해 $(4, 2)$에 붙일 수 있는 칸은 $(1, 5)$, $(2, 3)$, $(3, 1)$이다($\lambda_1 > \lambda_2 > \lambda_3$). [[induction-of-specht-representations|슈페히트 표현의 유도]]의 (1)에 의해
   $$
   \begin{aligned}
   &\operatorname{Ind}_{H'}^{S_7} r'^{*}S^{(4, 2)} \\
   &\quad \cong S^{(5, 2)} \oplus S^{(4, 3)} \oplus S^{(4, 2, 1)}
   \end{aligned}
   $$
   이다. [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해 $S^\mu$의 차원은 $f^\mu$이다. 표준 영 타블로와 그 개수의 (2)의 (iii), (5), (6)을 쓰면 $f^{(5, 1)} = 5$이고 $f^{(3, 3)} = f^{(3, 2)} = 5$이므로
   $$
   \begin{aligned}
   f^{(5, 2)} &= f^{(4, 2)} + f^{(5, 1)} \\
   &= 9 + 5 = 14, \\
   f^{(4, 3)} &= f^{(3, 3)} + f^{(4, 2)} \\
   &= 5 + 9 = 14
   \end{aligned}
   $$
   이다. 슈페히트 표현의 유도의 (3)에서 $7 f^{(4, 2)} = 63$은 세 차원의 합이므로 $f^{(4, 2, 1)} = 63 - 14 - 14 = 35$이다. 차원은 차례로 $14$, $14$, $35$이다.
:::

:::exercise[$\chi^{(4, 1, 1)}$의 세 값을 분기 규칙으로 구하기]
$\sigma \in S_6$이 $4$, $5$, $6$을 고정하고, $\sigma$를 $\{1, 2, 3\}$으로 제한한 치환이 $\pi \in S_3$이라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\chi^{(4, 1, 1)}(\sigma) \\
   &\quad = 3\chi^{(3)}(\pi) + 3\chi^{(2, 1)}(\pi) \\
   &\qquad + \chi^{(1^3)}(\pi)
   \end{aligned}
   $$
2. $\sigma$가 항등치환, $(1\ 2)$, $(1\ 2\ 3)$일 때의 값을 구하라.
:::

:::solution
1. $S_6$의 $\sigma$는 $6$을, 그 제한은 $S_5$에서 $5$를, 다시 그 제한은 $S_4$에서 $4$를 고정하므로 [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]의 (4)를 세 번 쓸 수 있다. 제한한 치환에서의 값이라는 것을 줄여 지표만 적는다. 떼어 낼 수 있는 칸은 [[young-diagram|영 그림과 켤레 분할]]의 (4)로 찾는다. $S_5$로 내려가면
   $$
   \chi^{(3, 1, 1)} + \chi^{(4, 1)}
   $$
   이고, $(3, 1, 1)$에서 $(2, 1, 1)$과 $(3, 1)$, $(4, 1)$에서 $(3, 1)$과 $(4)$가 나오므로 $S_4$로 내려가면
   $$
   \chi^{(2, 1, 1)} + 2\chi^{(3, 1)} + \chi^{(4)}
   $$
   이다. $(2, 1, 1)$에서 $(1^3)$과 $(2, 1)$, $(3, 1)$에서 $(2, 1)$과 $(3)$, $(4)$에서 $(3)$이 나오므로 $S_3$에서는
   $$
   \begin{aligned}
   &\bigl(\chi^{(1^3)} + \chi^{(2, 1)}\bigr) \\
   &\quad + 2\bigl(\chi^{(2, 1)} + \chi^{(3)}\bigr) + \chi^{(3)}
   \end{aligned}
   $$
   이다. 정리하면 구하는 식이다.

2. [[specht-representation-examples|슈페히트 표현의 예]]의 (1)–(3)에 의해 $\chi^{(3)}(\pi) = 1$이고, $\chi^{(2, 1)}(\pi)$는 $\pi$의 고정점의 개수에서 $1$을 뺀 수이며, $\chi^{(1^3)}(\pi) = \operatorname{sgn} \pi$이다. 부호는 [[sign-of-a-permutation|치환의 부호]]의 (4)로 읽는다.
   $$
   \begin{array}{c|ccc}
   \pi & e & (1\ 2) & (1\ 2\ 3) \\ \hline
   \chi^{(3)} & 1 & 1 & 1 \\
   \chi^{(2, 1)} & 2 & 0 & -1 \\
   \chi^{(1^3)} & 1 & -1 & 1 \\ \hline
   \text{값} & 10 & 2 & 1
   \end{array}
   $$
   $e$는 항등치환이다. 마지막 행이 $\chi^{(4, 1, 1)}(\sigma)$이고 차례로 $10$, $2$, $1$이다.
:::

:::exercise[(3, 1) 에 가로 띠와 세로 띠 붙이기]
$H$를 $\{1, 2, 3, 4\}$를 자신으로 보내는 $\sigma \in S_6$ 전체의 부분군이라 하고, $\varphi : H \to S_4 \times S_2$를 [[pieri-rule-for-symmetric-groups|대칭군의 피에리 규칙]]에서 $m = 4$, $k = 2$로 둔 동형사상이라 하자. $S^{(3, 1)}$과 $S_2$의 자명한 표현의 외부 텐서곱을 $\varphi$로 끌어올린 $H$의 표현을 $U^{+}$, 자명한 표현 대신 부호 표현을 쓴 것을 $U^{-}$라 한다.

1. $\operatorname{Ind}_H^{S_6} U^{+}$와 $\operatorname{Ind}_H^{S_6} U^{-}$를 슈페히트 표현의 직합으로 나타내어라.
2. 두 유도 표현의 차원이 모두 $45$임을 1의 결과로 확인하라.
3. $n = m + 2$이고 $\nu$는 $m$의 분할, $\lambda$는 $[\nu] \subseteq [\lambda]$인 $n$의 분할이라 하자($m \ge 1$). $[\lambda] - [\nu]$가 가로 띠이면서 세로 띠인 것은 정확히, $[\lambda] - [\nu]$의 두 칸이 같은 행에도 같은 열에도 있지 않을 때임을 보이고, 1에서 두 유도 표현에 함께 나오는 $S^\lambda$를 모두 찾아라.
:::

:::solution
1. $\nu = (3, 1)$이다. 피에리 규칙의 (3)에 의해 $\operatorname{Ind}_H^{S_6} U^{+}$의 성분은 $[\lambda] - [\nu]$가 가로 띠인 $6$의 분할 $\lambda$마다 $S^\lambda$ 하나씩이다. [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (5)의 (i)에 의해 조건은 $\lambda_1 \ge 3 \ge \lambda_2 \ge 1 \ge \lambda_3$이고 $\lambda_4 = 0$인 것이다. $\lambda_3 = 0$이면 $(\lambda_1, \lambda_2)$는 $(5, 1)$, $(4, 2)$, $(3, 3)$이고, $\lambda_3 = 1$이면 $(4, 1)$, $(3, 2)$이다. 따라서
   $$
   \begin{aligned}
   &\operatorname{Ind}_H^{S_6} U^{+} \\
   &\quad \cong S^{(5, 1)} \oplus S^{(4, 2)} \oplus S^{(3, 3)} \\
   &\qquad \oplus S^{(4, 1, 1)} \oplus S^{(3, 2, 1)}
   \end{aligned}
   $$
   이다. [[sign-twist-of-specht-representation|부호를 곱한 슈페히트 표현과 켤레 분할]]의 (5)와 (4)의 (i)에 의해 $\operatorname{Ind}_H^{S_6} U^{-}$의 성분은 모든 $i$에서 $\nu_i \le \lambda_i \le \nu_i + 1$인 $\lambda$이다. 늘린 두 행이 $\{1, 2\}$이면 $(4, 2)$, $\{1, 3\}$이면 $(4, 1, 1)$, $\{2, 3\}$이면 $(3, 2, 1)$, $\{3, 4\}$이면 $(3, 1, 1, 1)$이다. $\nu_3 = \nu_4 = \cdots = 0$이므로 $i \ge 4$인 $i$행을 늘리려면 $3$행부터 $i - 1$행까지도 모두 늘려야 한다. 두 행만 늘리므로 이것이 전부이다. 따라서
   $$
   \begin{aligned}
   &\operatorname{Ind}_H^{S_6} U^{-} \\
   &\quad \cong S^{(4, 2)} \oplus S^{(4, 1, 1)} \\
   &\qquad \oplus S^{(3, 2, 1)} \oplus S^{(3, 1^3)}
   \end{aligned}
   $$
   이다.

2. $S^\lambda$의 차원은 $f^\lambda$이다([[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)). [[standard-young-tableau|표준 영 타블로와 그 개수]]의 (2)의 (iii), (4), (5), (6)에서
   $$
   \begin{aligned}
   f^{(5, 1)} &= 5, \\
   f^{(4, 2)} &= 5 + 4 = 9, \\
   f^{(3, 3)} &= f^{(3, 2)} = 5, \\
   f^{(4, 1, 1)} &= 6 + 4 = 10, \\
   f^{(3, 2, 1)} &= 5 + 6 + 5 = 16, \\
   f^{(3, 1^3)} &= f^{(4, 1, 1)} = 10
   \end{aligned}
   $$
   이다. $f^{(3, 2, 1)}$은 $(2^2, 1)$, $(3, 1^2)$, $(3, 2)$의 값의 합이다. 따라서 차원은 $5 + 9 + 5 + 10 + 16 = 45$와 $9 + 10 + 16 + 10 = 45$이다. 피에리 규칙의 (4)가 말하는 수 $\frac{6!}{4!\,2!} \cdot f^{(3, 1)} = 15 \cdot 3 = 45$와 맞는다.

3. $[\lambda] - [\nu]$의 칸은 $2$개이다([[young-diagram|영 그림과 켤레 분할]]의 (7)). 정의에 의해 가로 띠라는 것은 두 칸이 같은 열에 있지 않다는 것이고, 세로 띠라는 것은 같은 행에 있지 않다는 것이다. 따라서 둘을 함께 만족하는 것은 정확히 두 칸이 같은 행에도 같은 열에도 있지 않을 때이다. 1의 두 목록에 함께 있는 것은 $S^{(4, 2)}$, $S^{(4, 1, 1)}$, $S^{(3, 2, 1)}$의 셋이다. 나머지에서는 $(5, 1)$과 $(3, 3)$에 붙인 두 칸이 한 행에, $(3, 1^3)$에 붙인 두 칸이 한 열에 있다.
:::

:::exercise[한 점의 안정자로 제한한 표현에서 분할 되찾기]
$n \ge 2$이고 $H = \{\sigma \in S_n : \sigma(n) = n\}$이라 하자.

1. $n \ge 3$이라 하자. $\lambda$, $\mu$가 $n$의 분할이고 $S^\lambda$와 $S^\mu$를 $H$로 제한한 두 표현이 동형이면 $\lambda = \mu$임을 보여라.
2. $n = 2$이면 1이 성립하지 않음을 보여라.
3. $S_3$의 표현 가운데, 서로 동형이 아니지만 $H = \{\sigma \in S_3 : \sigma(3) = 3\}$으로 제한하면 동형이 되는 두 표현을 찾아라. 1에서 기약 표현만 다룬 까닭을 이 예로 설명하라.
:::

:::solution
1. $D(\lambda)$를 $\lambda$에서 칸 하나를 떼어 얻는 분할 $\lambda - c$ 전체의 집합이라 하자. [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]의 (3)에 의해 $\nu \in D(\lambda)$인 것은 정확히 $S^\lambda$를 $H$로 제한한 표현에서 $r^{*}S^\nu$의 기약 성분의 개수가 $1$일 때이다. 동형인 표현에서 이 개수는 같으므로([[multiplicity-of-irreducible-representation|기약 성분의 개수]]의 (3)) $D(\lambda) = D(\mu)$이다. 떼어 낼 수 있는 칸은 늘 있으므로([[young-diagram|영 그림과 켤레 분할]]의 (4)) 이 집합은 공집합이 아니다.

   $D(\lambda)$에 서로 다른 두 원소 $\lambda - c$, $\lambda - d$가 있으면 $c \ne d$이므로 $[\lambda - c] \cup [\lambda - d] = [\lambda]$이다. $D(\lambda)$의 모든 원소의 영 그림은 $[\lambda]$에 포함되므로 $[\lambda]$는 $D(\lambda)$의 원소의 영 그림 전체의 합집합이다. $D(\mu)$도 같은 집합이므로 $[\mu]$도 그 합집합이고, $[\lambda] = [\mu]$에서 $\lambda = \mu$이다(영 그림과 켤레 분할의 (2)).

   $D(\lambda) = D(\mu)$의 원소가 $\nu$ 하나뿐이라 하자. 그러면 $\lambda$와 $\mu$에는 떼어 낼 수 있는 칸이 하나뿐이므로 두 분할은 각각 항이 모두 같다. 실제로 영 그림과 켤레 분할의 (4)의 (i)에 의해 $\lambda_i > \lambda_{i+1}$인 $i$마다 떼어 낼 수 있는 칸이 하나 있고, $i = \ell(\lambda)$가 그런 $i$이므로 다른 $i$에서는 $\lambda_i = \lambda_{i+1}$이다. $\lambda = (a^b)$, $ab = n$으로 쓰면 떼어 내는 칸은 $(b, a)$이고 $\nu$는 다음과 같다.
   - $b = 1$이면 $\nu = (n - 1)$이다.
   - $a = 1$이면 $\nu = (1^{n-1})$이다.
   - $a \ge 2$이고 $b \ge 2$이면 $\nu = (a^{b-1}, a - 1)$이고 $\nu_1 = a \ge 2$, $\ell(\nu) = b \ge 2$이다.

   $n - 1 \ge 2$이므로 첫째 경우에는 $\nu_1 \ge 2$, $\ell(\nu) = 1$이고 둘째 경우에는 $\nu_1 = 1$, $\ell(\nu) \ge 2$이다. 따라서 $\nu$를 보면 세 경우 가운데 어느 것인지 알 수 있고, 첫째와 둘째 경우에 $\lambda$는 $(n)$과 $(1^n)$, 셋째 경우에 $\lambda$는 $a = \nu_1$, $b = \ell(\nu)$로 정해진다. $\mu$에도 같은 말을 쓸 수 있으므로 $\lambda = \mu$이다.

2. $n = 2$이면 $D((2)) = D((1^2)) = \{(1)\}$이므로 대칭군의 분기 규칙의 (3)에 의해 $S^{(2)}$와 $S^{(1^2)}$을 $H$로 제한한 표현은 둘 다 $r^{*}S^{(1)}$과 동형이다. 그러나 $(2) \ne (1^2)$이다. 1의 증명에서는 $n - 1 \ge 2$를 쓴 곳, 곧 $(n - 1)$과 $(1^{n-1})$이 다르다는 것이 깨진다.

3. $V = S^{(2, 1)}$, $W = S^{(3)} \oplus S^{(1^3)}$이라 하자. 대칭군의 분기 규칙의 (3)에 의해 $V$를 $H$로 제한한 표현은 $r^{*}S^{(1^2)} \oplus r^{*}S^{(2)}$와 동형이다. 같은 항목의 (4)에 의해 $W$를 $H$로 제한한 표현의 지표는 $(\chi^{(2)} + \chi^{(1^2)}) \circ r$이고, 앞의 표현의 지표와 같다. 지표가 같은 두 표현은 동형이므로([[character-determines-representation|지표가 표현을 정한다]]의 (1)) 제한한 두 표현은 동형이다. $V$는 기약 표현이고([[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (1)) $W$는 기약 표현이 아니다. 직합의 첫째 성분 $S^{(3)}$이 주는 $1$차원 불변 부분공간이 $\{0\}$도 $W$ 전체도 아니기 때문이다([[direct-sum-of-representations|표현의 직합]]의 (2)). 따라서 $V \not\cong W$이다. 곧 기약이라는 가정이 없으면 제한한 표현이 원래 표현을 정하지 못한다.
:::

:::exercise[유도한 뒤 제한하기와 제한한 뒤 유도하기]
$n \ge 2$이고 $\nu$는 $n$의 분할이다. $H = \{\sigma \in S_{n+1} : \sigma(n + 1) = n + 1\}$과 $H_0 = \{\sigma \in S_n : \sigma(n) = n\}$이라 하고, $r : H \to S_n$과 $r_0 : H_0 \to S_{n-1}$을 마지막 글자를 뺀 집합으로 제한하는 동형사상이라 하자. $H$의 표현 $V$를 $\operatorname{Ind}_H^{S_{n+1}} r^{*}S^\nu$를 $H$로 제한한 것으로, $S_n$의 표현 $W$를 $S^\nu$를 $H_0$으로 제한한 표현을 $S_n$으로 유도한 것으로 둔다.

1. $n$의 분할 $\mu \ne \nu$에 대하여, 붙일 수 있는 칸 $c$와 그다음에 떼어 낼 수 있는 칸 $d$로 $(\nu + c) - d = \mu$인 $(c, d)$의 개수와, 떼어 낼 수 있는 칸 $d$와 그다음에 붙일 수 있는 칸 $c$로 $(\nu - d) + c = \mu$인 $(d, c)$의 개수가 같음을 보여라.
2. $V \cong r^{*}(S^\nu \oplus W)$임을 보여라.
3. 2의 두 쪽의 차원을 견주면 어떤 등식이 되는가?
:::

:::solution
1. $\mu \ne \nu$이므로 두 경우 모두 $c \ne d$이다. $(\nu + c) - d = \mu$이면 $[\mu] = ([\nu] \cup \{c\}) - \{d\}$이고 $c \notin [\nu]$, $d \in [\nu]$이므로 $[\mu] - [\nu] = \{c\}$, $[\nu] - [\mu] = \{d\}$이다. $(\nu - d) + c = \mu$일 때에도 $c$는 $[\nu]$의 칸이 아니다($c \in [\nu]$이면 $c \notin [\nu] - \{d\}$에서 $c = d$이다). 따라서 여기에서도 $[\mu] - [\nu] = \{c\}$, $[\nu] - [\mu] = \{d\}$이다. 곧 $c$와 $d$는 $\mu$로 정해지므로 두 개수는 모두 $1$ 이하이고, $[\mu] - [\nu]$와 $[\nu] - [\mu]$ 가운데 하나라도 칸이 하나가 아니면 둘 다 $0$이다.

   이제 $[\mu] - [\nu] = \{c\}$, $[\nu] - [\mu] = \{d\}$라 하자. $[\nu] \cup [\mu] = [\nu] \cup \{c\}$와 $[\nu] \cap [\mu] = [\nu] - \{d\}$는, 왼쪽과 위로 닫힌 두 유한집합의 합집합과 교집합이므로 왼쪽과 위로 닫혀 있다. [[young-diagram|영 그림과 켤레 분할]]의 (2)에 의해 둘은 어떤 분할의 영 그림이고, 그 (6)과 (4)에 의해 $c$는 $\nu$에 붙일 수 있는 칸, $d$는 $\nu$에서 떼어 낼 수 있는 칸이다. $([\nu] \cup \{c\}) - \{d\} = [\mu] = ([\nu] - \{d\}) \cup \{c\}$이므로 $d$는 $\nu + c$에서 떼어 낼 수 있고 $c$는 $\nu - d$에 붙일 수 있으며, 두 개수는 모두 $1$이다.

2. [[induction-of-specht-representations|슈페히트 표현의 유도]]의 (2)와 [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]의 (4)를 $n + 1$에 쓴 것에 의해, $\sigma \in H$에서
   $$
   \chi_V(\sigma) = \sum_{c} \sum_{d} \chi^{(\nu + c) - d}(r(\sigma))
   $$
   이다. $c$는 $\nu$에 붙일 수 있는 칸, $d$는 $\nu + c$에서 떼어 낼 수 있는 칸 전체에 걸친다. 한편 대칭군의 분기 규칙의 (4)에 의해 $\chi^\nu|_{H_0} = \sum_{d} \chi^{\nu - d} \circ r_0$이고, 유도한 함수는 선형이므로([[character-of-induced-representation|유도 표현의 지표]]의 (2)와 (5)) 슈페히트 표현의 유도의 (2)를 $n - 1$에 쓰면
   $$
   \chi_W = \sum_{d} \sum_{c} \chi^{(\nu - d) + c}
   $$
   이다. 여기서 $d$는 $\nu$에서 떼어 낼 수 있는 칸, $c$는 $\nu - d$에 붙일 수 있는 칸 전체에 걸친다.

   두 이중합에서 같은 $\chi^\mu$를 모은다. $\mu \ne \nu$이면 1에 의해 $\chi^\mu$가 나오는 횟수가 같다. $\mu = \nu$이면 첫째 합에서는 $d = c$일 때이므로 그 횟수는 $\nu$에 붙일 수 있는 칸의 개수이고, 둘째 합에서는 $c = d$일 때이므로 $\nu$에서 떼어 낼 수 있는 칸의 개수이다(영 그림과 켤레 분할의 (6)의 (ii)). 앞의 것이 뒤의 것보다 하나 많다((6)의 (iii)). 따라서
   $$
   \chi_V = (\chi^\nu + \chi_W) \circ r
   $$
   이다. 오른쪽은 $S^\nu \oplus W$를 $r$로 끌어올린 표현의 지표이므로([[character-of-a-representation|표현의 지표]]의 (4)의 (ii), 대칭군의 분기 규칙의 (1)의 (i)) [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 $V \cong r^{*}(S^\nu \oplus W)$이다.

3. 유도 표현의 지표의 (4)의 (i)에서 $V$의 차원은 $(n + 1) f^\nu$이고 $W$의 차원은 $n f^\nu$이다. 따라서 $(n + 1) f^\nu = f^\nu + n f^\nu$라는 등식이 된다.
:::

:::exercise[서로소인 3-순환치환을 곱했을 때의 지표]
$m \ge 1$, $n = m + 3$이고 $\lambda$는 $n$의 분할이다. $\pi \in S_m$에 대하여 $a_\pi \in S_n$은 $\pi$를 $m$보다 큰 수에서 항등함수로 늘린 치환이고, $\gamma = (m + 1\ \ m + 2\ \ m + 3)$이다. $h(\pi)$를 $[\lambda] - [\nu]$가 가로 띠인 $m$의 분할 $\nu$ 전체에 걸친 $\chi^\nu(\pi)$의 합, $v(\pi)$를 세로 띠인 $\nu$ 전체에 걸친 합이라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   2\chi^\lambda(a_\pi \gamma) &= 3\bigl(h(\pi) + v(\pi)\bigr) \\
   &\quad - \chi^\lambda(a_\pi)
   \end{aligned}
   $$
2. $\chi^{(3, 2, 1)}((1\ 2\ 3))$을 구하고, 1을 써서 $\chi^{(3, 2, 1)}((1\ 2\ 3)(4\ 5\ 6))$을 구하라.
:::

:::solution
1. $B$를 $1, \dots, m$을 모두 고정하는 치환 전체의 부분군이라 하자. $k = 3$이므로 $|B| = 6$이고, $B$의 원소는 항등치환 $e$, 호환 셋, $\gamma$, $\gamma^{-1}$이다. 부호는 호환에서 $-1$이고 나머지 셋에서 $1$이다([[sign-of-a-permutation|치환의 부호]]의 (4)). [[pieri-rule-for-symmetric-groups|대칭군의 피에리 규칙]]의 (2)와 [[sign-twist-of-specht-representation|부호를 곱한 슈페히트 표현과 켤레 분할]]의 (6)의 지표 등식을 더하면 호환의 항이 지워지고 나머지는 두 번씩 나오므로
   $$
   \begin{aligned}
   &\frac{1}{6}\bigl(2\chi^\lambda(a_\pi) + 2\chi^\lambda(a_\pi\gamma) \\
   &\qquad + 2\chi^\lambda(a_\pi\gamma^{-1})\bigr) \\
   &\quad = h(\pi) + v(\pi)
   \end{aligned}
   $$
   이다. $\tau = (m + 1\ \ m + 2)$라 하면 $\tau$는 $a_\pi$와 교환되고(피에리 규칙의 (1)) $\tau\gamma\tau^{-1} = (m + 2\ \ m + 1\ \ m + 3) = \gamma^{-1}$이므로 $\tau(a_\pi\gamma)\tau^{-1} = a_\pi\gamma^{-1}$이다. 지표는 켤레류 위에서 상수이므로([[character-of-a-representation|표현의 지표]]의 (2)) $\chi^\lambda(a_\pi\gamma^{-1}) = \chi^\lambda(a_\pi\gamma)$이다. 따라서 $\chi^\lambda(a_\pi) + 2\chi^\lambda(a_\pi\gamma) = 3(h(\pi) + v(\pi))$이다.

2. $\lambda = (3, 2, 1)$, $m = 3$, $\pi = (1\ 2\ 3) \in S_3$이다. $a_\pi$는 $4$, $5$, $6$을 고정하므로 [[branching-rule-for-symmetric-groups|대칭군의 분기 규칙]]의 (4)를 세 번 쓴다. $S_5$에서는 $(2^2, 1)$, $(3, 1^2)$, $(3, 2)$가 하나씩 나온다. $(2^2, 1)$에서 $(2, 1^2)$과 $(2^2)$, $(3, 1^2)$에서 $(2, 1^2)$과 $(3, 1)$, $(3, 2)$에서 $(2^2)$과 $(3, 1)$이 나오므로 $S_4$에서는 $(2, 1^2)$, $(2^2)$, $(3, 1)$이 두 번씩 나온다. 다시 $(2, 1^2)$에서 $(1^3)$과 $(2, 1)$, $(2^2)$에서 $(2, 1)$, $(3, 1)$에서 $(2, 1)$과 $(3)$이 나오므로
   $$
   \begin{aligned}
   &\chi^{(3, 2, 1)}(a_\pi) \\
   &\quad = 2\chi^{(3)}(\pi) + 6\chi^{(2, 1)}(\pi) \\
   &\qquad + 2\chi^{(1^3)}(\pi)
   \end{aligned}
   $$
   이다. [[specht-representation-examples|슈페히트 표현의 예]]의 (1)–(3)에서 세 지표의 값은 $1$, $-1$, $1$이므로 $\chi^{(3, 2, 1)}((1\ 2\ 3)) = 2 - 6 + 2 = -2$이다.

   $[\lambda] - [\nu]$가 가로 띠인 $3$의 분할 $\nu$는 $3 \ge \nu_1 \ge 2 \ge \nu_2 \ge 1 \ge \nu_3 \ge 0$을 만족하는 것이다([[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (5)의 (i)). $\nu_1 \ge 2$, $\nu_2 \ge 1$이고 크기가 $3$이므로 $(2, 1)$ 하나이다. 세로 띠이려면 부호를 곱한 슈페히트 표현과 켤레 분할의 (4)의 (i)에 의해 $\nu_i \ge \lambda_i - 1$이어야 하므로 $\nu_1 \ge 2$, $\nu_2 \ge 1$이고, 역시 $(2, 1)$ 하나이다($3 - 2$, $2 - 1$, $1 - 0$이 모두 $1$이다). 따라서 $h(\pi) = v(\pi) = \chi^{(2, 1)}(\pi) = -1$이고
   $$
   \begin{aligned}
   &2\chi^{(3, 2, 1)}((1\ 2\ 3)(4\ 5\ 6)) \\
   &\quad = 3 \cdot (-2) - (-2) = -4
   \end{aligned}
   $$
   이다. 구하는 값은 $-2$이다.
:::

:::exercise[교대군으로 제한했다가 다시 유도하기]
$n \ge 2$이고 $\lambda$는 $n$의 분할이다. $A_n$은 [[alternating-group|교대군]]이다.

1. $S^\lambda$를 $A_n$으로 제한한 표현을 다시 $S_n$으로 유도한 표현은 $S^\lambda \oplus S^{\lambda'}$과 동형임을 보여라.
2. 이 유도 표현에서 $S^\lambda$의 기약 성분의 개수를 $\lambda \ne \lambda'$일 때와 $\lambda = \lambda'$일 때로 나누어 구하라.
3. $\sigma \in S_n$이 홀치환이면, $n$의 분할 $\lambda$ 전체에 걸친 $\chi^\lambda(\sigma)$의 합이 $0$임을 보여라. $\sigma = (1\ 2)$이고 $n = 3$일 때 직접 확인하라.
:::

:::solution
1. 유도 표현의 지표를 $f$라 하자. 교대군의 (2)에 의해 $[S_n : A_n] = 2$이고 $A_n$은 $S_n$의 정규부분군이다. [[character-of-induced-representation|유도 표현의 지표]]의 (5)와 (4)의 (iii)에 의해 $g \notin A_n$이면 $f(g) = 0$이고, $g \in A_n$이면
   $$
   \begin{aligned}
   f(g) &= \frac{1}{|A_n|} \sum_{x \in S_n} \chi^\lambda(x^{-1}gx) \\
   &= \frac{|S_n|}{|A_n|}\, \chi^\lambda(g) = 2\chi^\lambda(g)
   \end{aligned}
   $$
   이다. 가운데 등식은 $\chi^\lambda$가 $S_n$의 켤레류 위에서 상수라는 것이다([[character-of-a-representation|표현의 지표]]의 (2)). 두 경우를 합치면 $f = (1 + \operatorname{sgn})\chi^\lambda$이다. [[sign-twist-of-specht-representation|부호를 곱한 슈페히트 표현과 켤레 분할]]의 (1)에 의해 이것은 $\chi^\lambda + \chi^{\lambda'}$이고, $S^\lambda \oplus S^{\lambda'}$의 지표이다(표현의 지표의 (4)의 (ii)). [[character-determines-representation|지표가 표현을 정한다]]의 (1)에 의해 두 표현은 동형이다.

2. $S^\lambda$와 $S^{\lambda'}$은 기약 표현이고, $\lambda \ne \lambda'$이면 서로 동형이 아니다([[irreducible-representations-of-symmetric-group|대칭군의 기약 표현의 분류]]의 (1), (4)). 따라서 $\lambda \ne \lambda'$이면 $1$개이고, $\lambda = \lambda'$이면 유도 표현이 $S^\lambda \oplus S^\lambda$와 동형이므로 $2$개이다.

3. $\lambda$에 $\lambda'$을 대응시키는 것은 $n$의 분할 전체에서 자신으로 가는 전단사이다([[young-diagram|영 그림과 켤레 분할]]의 (3)의 (ii)). 따라서 문제의 합을 $s$라 하면 $s$는 $\chi^{\lambda'}(\sigma)$를 $\lambda$ 전체에 걸쳐 더한 것과 같다. $\sigma$가 홀치환이면 $\chi^{\lambda'}(\sigma) = -\chi^\lambda(\sigma)$이므로 $s = -s$이고 $s = 0$이다. $n = 3$이고 $\sigma = (1\ 2)$이면 $(3)$, $(2, 1)$, $(1^3)$에서의 값은 [[specht-representation-examples|슈페히트 표현의 예]]의 (1)–(3)에 의해 $1$, $0$, $-1$이고 합은 $0$이다.
:::
