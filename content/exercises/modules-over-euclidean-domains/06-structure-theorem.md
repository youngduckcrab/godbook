---
written_by: Claude
status: reviewed
sources:
  - ref: macdonald-modern-algebra
    loc: "Finitely Generated Modules over PIDs 장, Classifications 절의 Elementary Divisors 소절, Example 'Finding IFs and EDs'(exe-finding-ifs-and-eds), source/main.ptx:17588–17611 — 문제 '유리수 계수 다항식환 위의 한 2 × 3 행렬이 제시하는 가군'과 같은 종류의 계산(출처는 k[x]/(x²−1) 등의 직합에서 불변 인자 꼴과 기본 인자 꼴을 구하게 한다. 이 문제는 행렬의 소행렬식에서 불변 인자를 먼저 읽는다)"
added: 2026-12-08
---

:::exercise[유리수 계수 다항식환 위의 한 2 × 3 행렬이 제시하는 가군]
[[rational-numbers-field|유리수체]]의 (1)의 체 $\mathbb{Q}$ 위의 다항식환 $\mathbb{Q}[X]$의 원소를 성분으로 하는 행렬
$$
A = \begin{pmatrix} X - 1 & X^2 - X & X^2 - X \\ X^2 - 1 & X^2 - 1 & X^2 - 1 \end{pmatrix}
$$
이 제시하는 $\mathbb{Q}[X]$-가군 $M = \operatorname{Coker} A$를 생각하자.

1. $\mathfrak{d}_1(A)$와 $\mathfrak{d}_2(A)$를 구하고, $M$의 자유 계수와 모든 항이 모닉인 불변 인자의 열을 구하라.
2. $M$의 기본 인자의 열 하나를 구하고, $\operatorname{Ann}_{\mathbb{Q}[X]}(M)$을 구하라.
3. $\mathbb{Q}[X]$의 모든 기약원 $p$와 자연수 $k$에서 $\beta_{p,k}(M)$을 구하라.
:::

:::solution
[[euclidean-domain|유클리드 정역]]의 (3)에 의해 $\mathbb{Q}[X]$는 유클리드 정역이다. $\mathfrak{d}_k$는 [[minors-of-a-matrix|소행렬식과 소행렬식 아이디얼]]의 것이고, 구조 정리의 꼴 $\mathcal{Z}(d; r)$은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다. 아래에서 $f \mid g$이면 모든 $c \in \mathbb{Q}$에서 $g(c) = f(c)h(c)$인 $h$가 있다는 것([[evaluation-homomorphism|대입 준동형]]의 (2))을 여러 번 쓴다.

1. *1차.* 성분은 $X - 1$, $X(X - 1)$, $(X + 1)(X - 1)$이므로 모두 $(X - 1)\mathbb{Q}[X]$에 속하고, $X - 1$ 자신이 성분이다. 소행렬식과 소행렬식 아이디얼의 (3)과 (4)에 의해 $\mathfrak{d}_1(A) = (X - 1)\mathbb{Q}[X]$이다.

   *2차.* 열 $l < l'$을 남긴 소행렬식을 $\Delta_{ll'}$로 쓰자. 둘째 열과 셋째 열이 같으므로 $\Delta_{23} = 0$이고 $\Delta_{12} = \Delta_{13}$이며,
   $$
   \begin{aligned}
   \Delta_{12} &= (X - 1)(X^2 - 1) \\
   &\quad - (X^2 - X)(X^2 - 1) \\
   &= (X^2 - 1)(X - 1)(1 - X) \\
   &= -(X - 1)^3(X + 1)
   \end{aligned}
   $$
   이다. 세 소행렬식이 모두 $\Delta_{12}\mathbb{Q}[X]$에 속하므로 같은 항목의 (3)에 의해 $\mathfrak{d}_2(A) = (X - 1)^3(X + 1)\mathbb{Q}[X]$이다($-1$은 가역원이다).

   *불변 인자.* [[uniqueness-of-smith-normal-form|스미스 표준형의 유일성]]의 (4)에 의해 영이 아닌 대각성분이 모두 모닉인 $A$의 스미스 표준형이 하나 있다. 그 대각성분을 $d_1, \dots, d_r$라 하면 유일성의 (1)에 의해 $\mathfrak{d}_2(A) \ne \{0\}$이므로 $r = 2$이고, $d_1\mathbb{Q}[X] = (X - 1)\mathbb{Q}[X]$, $d_1d_2\mathbb{Q}[X] = (X - 1)^3(X + 1)\mathbb{Q}[X]$이다. 같은 주 아이디얼을 생성하는 두 모닉 다항식은 같으므로([[irreducible-polynomial|기약 다항식]]의 (1)에 의해 가역원은 영이 아닌 상수이고, 모닉끼리는 그 상수가 $1$이다) $d_1 = X - 1$, $d_1d_2 = (X - 1)^3(X + 1)$이고, 정역에서 $X - 1$을 소거하면 $d_2 = (X - 1)^2(X + 1)$이다. 두 대각성분 모두 차수가 $1$ 이상이라 가역원이 아니므로 구조 정리의 (1)에서 $p = 0$, $s = 2$, $r = m - t = 2 - 2 = 0$이고
   $$
   M \cong \mathcal{Z}(d_1, d_2; 0)
   $$
   이다. [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)에 의해 $M$의 자유 계수는 $0$이고, [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (4), (5)에 의해 모든 항이 모닉인 $M$의 불변 인자의 열은 $X - 1,\ (X - 1)^2(X + 1)$이다.

2. *기본 인자.* $X - 1$과 $X + 1$은 차수가 $1$이라 기약이고(기약 다항식의 (3)의 (ii)), 서로 다른 모닉 다항식이라 기약 다항식의 (3)의 (iii)에 의해 연관원이 아니다. 따라서 $d_1 = (X - 1)^1$의 소인수 꼴은 $q_1 = X - 1$, $e_1 = 1$이고, $d_2$의 소인수 꼴은 $q_1 = X - 1$, $e_1 = 2$, $q_2 = X + 1$, $e_2 = 1$이다. [[elementary-divisors-of-modules|기본 인자 꼴]]의 (5)에 의해
   $$
   X - 1, \quad (X - 1)^2, \quad X + 1
   $$
   은 $M$의 기본 인자의 열이다.

   *소멸 아이디얼.* 구조 정리의 (6)에 의해 $r = 0$, $s = 2$이므로 $\operatorname{Ann}_{\mathbb{Q}[X]}(M) = (X - 1)^2(X + 1)\mathbb{Q}[X]$이다.

3. [[counting-invariants-of-modules|가군의 셈 불변량]]의 (3), (7)에 의해 $\beta_{p,k}(M)$은 $d_1$, $d_2$ 가운데 $p^k$가 나누는 것의 개수이다($r = 0$).

   *$p = X - 1$.* $X - 1$은 $d_1$, $d_2$를 모두 나누고, $(X - 1)^2$은 $d_2$를 나누며 $d_1$을 나누지 않는다(차수가 더 크다). $(X - 1)^3 \mid d_2$라면 $(X - 1)^3h = (X - 1)^2(X + 1)$에서 소거해 $(X - 1)h = X + 1$이고, $X$에 $1$을 넣으면 $0 = 2$가 되어 모순이다. 따라서
   $$
   \begin{gathered}
   \beta_{X-1,1}(M) = 2, \\
   \beta_{X-1,2}(M) = 1
   \end{gathered}
   $$
   이고 $k \ge 3$이면 $\beta_{X-1,k}(M) = 0$이다($(X - 1)^3 \mid (X - 1)^k$이므로 $(X - 1)^k$가 나누면 $(X - 1)^3$도 나눈다).

   *$p = X + 1$.* $X + 1$은 $d_2$를 나누고, $d_1 = X - 1$을 나누지 않는다($X$에 $-1$을 넣으면 $-2 \ne 0$). $(X + 1)^2 \mid d_2$라면 소거해 $(X + 1) \mid (X - 1)^2$이고 $X$에 $-1$을 넣으면 $0 = 4$가 되어 모순이다. 따라서 $\beta_{X+1,1}(M) = 1$이고 $k \ge 2$이면 $\beta_{X+1,k}(M) = 0$이다.

   *그 밖의 기약원.* $p$가 $X - 1$과도 $X + 1$과도 연관원이 아닌 기약원이면, 기본 인자 꼴의 (2)의 (ii)에 의해 $p$는 $d_1$도 $d_2$도 나누지 않고, 따라서 $p^k$도 나누지 않는다. 곧 $\beta_{p,k}(M) = 0$이다. $p$가 $X - 1$이나 $X + 1$과 연관원이면 셈 불변량의 (8)에 의해 위의 값과 같다.
:::

:::exercise[셈 불변량이 주어진 정수 위의 가군]
유한생성 $\mathbb{Z}$-가군 $M$의 자유 계수가 $1$이고, 양의 소수 $p$와 자연수 $k$에서
$$
\begin{aligned}
&\beta_{2,1}(M) = \beta_{2,2}(M) = \beta_{2,3}(M) = 2, \\
&\beta_{3,1}(M) = 3, \quad \beta_{3,2}(M) = 2, \\
&\beta_{7,1}(M) = 2
\end{aligned}
$$
이며, 그 밖의 모든 양의 소수 $p$와 자연수 $k$에서 $\beta_{p,k}(M) = 1$이라 하자. 모든 항이 $2$ 이상인 $M$의 불변 인자의 열과, 모든 항이 양의 소수의 거듭제곱인 기본 인자의 열을 구하라.
:::

:::solution
$\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것이고, $\mathcal{Z}(d; r)$은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다.

*답을 짐작하기.* [[elementary-divisors-of-modules|기본 인자 꼴]]의 (4)에 의해 $p$의 거듭제곱이고 지수가 $k$ 이상인 기본 인자의 개수는 $\beta_{p,k}(M) - 1$이다. 주어진 값에서 $p = 2$일 때 그 개수는 $k = 1, 2, 3$에서 $1, 1, 1$이고 $k = 4$에서 $0$이므로 $2^3 = 8$ 하나, $p = 3$일 때는 $k = 1, 2, 3$에서 $2, 1, 0$이므로 $3$과 $9$, $p = 7$일 때는 $7$ 하나가 짐작된다. 이것을 불변 인자로 모으면 $3$과 $8 \cdot 9 \cdot 7 = 504$이다. 아래에서 이 짐작이 맞음을 보인다.

*짐작한 가군의 셈 불변량.* $N = \mathcal{Z}(3, 504; 1)$로 두자. $504 = 3 \cdot 168$이므로 $3 \mid 504$이고, $3$과 $504$는 $0$도 가역원도 아니므로 $3, 504$와 $1$은 구조 정리의 조건을 만족한다. 셈 불변량의 (7)에 의해 $\beta_{p,k}(N) = 1 + |\{i : p^k \mid d_i\}|$이고 $d_1 = 3$, $d_2 = 504 = 2^3 \cdot 3^2 \cdot 7$이다.

- $p = 2$: $3$은 홀수라 $2^k$가 나누지 않는다. $504 = 8 \cdot 63$이므로 $k \le 3$이면 $2^k \mid 504$이고, $504 = 16 \cdot 31 + 8$이므로 $16 \nmid 504$, 따라서 $k \ge 4$이면 $2^k \nmid 504$이다($16 \mid 2^k$이므로). 곧 $\beta_{2,k}(N)$은 $k \le 3$에서 $2$, $k \ge 4$에서 $1$이다.
- $p = 3$: $3 \mid 3$이고 $9 \nmid 3$이다. $504 = 9 \cdot 56$이고 $504 = 27 \cdot 18 + 18$이므로 $9 \mid 504$, $27 \nmid 504$이다. 곧 $\beta_{3,1}(N) = 3$, $\beta_{3,2}(N) = 2$이고 $k \ge 3$이면 $\beta_{3,k}(N) = 1$이다.
- $p = 7$: $7 \nmid 3$이고, $504 = 7 \cdot 72$, $504 = 49 \cdot 10 + 14$이므로 $7 \mid 504$, $49 \nmid 504$이다. 곧 $\beta_{7,1}(N) = 2$이고 $k \ge 2$이면 $\beta_{7,k}(N) = 1$이다.
- 그 밖의 양의 소수 $p$: $p \mid 3$이거나 $p \mid 2^3 \cdot 3^2 \cdot 7$이면 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p$는 $2$, $3$, $7$ 가운데 하나를 나누고, 이 셋은 소수라 양의 약수가 $1$과 자기 자신뿐이므로 $p \in \{2, 3, 7\}$이다. 따라서 $p \notin \{2, 3, 7\}$이면 $p$는 $3$도 $504$도 나누지 않고, $p \mid p^k$이므로 $p^k$도 나누지 않는다. 곧 $\beta_{p,k}(N) = 1$이다.

이것은 주어진 $\beta_{p,k}(M)$과 모두 같다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)에 의해 $\mathbb{Z}$의 기약원은 양의 소수 $p$와 $-p$이고, 셈 불변량의 (8)에 의해 $\beta_{-p,k} = \beta_{p,k}$이므로, $\mathbb{Z}$의 모든 기약원에서 $M$과 $N$의 셈 불변량이 같다.

*결론.* [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)에 의해 $N$의 자유 계수는 $1$이고 $M$의 자유 계수와 같다. [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (6)의 (iii)에서 (i)로 $M \cong N$이다. 따라서 $3, 504$는 $M$의 불변 인자의 열이고, 같은 항목의 (5)에 의해 모든 항이 $2$ 이상인 것은 이것 하나뿐이다. $3$과 $504$의 소인수 꼴을 기본 인자 꼴의 (5)대로 늘어놓은
$$
3, \quad 8, \quad 9, \quad 7
$$
은 $M$의 기본 인자의 열이다. 곧 $M \cong \mathbb{Z}/3\mathbb{Z} \oplus \mathbb{Z}/504\mathbb{Z} \oplus \mathbb{Z}$이다.
:::

:::exercise[소멸 아이디얼을 혼자 맡는 원소]
$D$가 [[euclidean-domain|유클리드 정역]]이라 하자.

1. $M$이 유한생성 $D$-가군이면 $\operatorname{Ann}_D(x) = \operatorname{Ann}_D(M)$인 $x \in M$이 있음을 보여라.
2. $D = \mathbb{Z}$, $M = \mathbb{Z}/2\mathbb{Z} \oplus \mathbb{Z}/2\mathbb{Z}$이면 1의 조건을 만족하는 $x$가 있지만 $M$은 순환 가군이 아님을 보여라. 곧 1의 $x$가 $M$을 생성한다고 할 수는 없다.
:::

:::solution
소멸 아이디얼 $\operatorname{Ann}_D$는 [[cyclic-module-and-annihilator|순환 가군과 소멸 아이디얼]]의 것이고, $\mathcal{Z}(d; r)$과 구조 정리의 조건은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다.

1. 구조 정리의 (2)에 의해 구조 정리의 조건을 만족하는 $d_1, \dots, d_s$와 $r$, 동형사상 $\varphi : M \to N = \mathcal{Z}(d; r)$이 있다. $N$의 원소 $z$로서 $\operatorname{Ann}_D(z) = \operatorname{Ann}_D(M)$인 것을 찾으면 된다. 실제로 그런 $z$가 있으면 $x = \varphi^{-1}(z)$로 두고, 순환 가군과 소멸 아이디얼의 (6)의 (i)을 단사인 $\varphi^{-1}$에 쓰면 $\operatorname{Ann}_D(x) = \operatorname{Ann}_D(z)$이다. [[direct-sum-of-modules|가군의 유한 직합]]의 (11)에 의해 $az = 0$인 것은 정확히 $z$의 모든 성분에서 $az_k = 0$일 때이다.

   - *$s = r = 0$.* $M$은 영가군이고 $x = 0_M$으로 두면 순환 가군과 소멸 아이디얼의 (1)에 의해 $\operatorname{Ann}_D(0_M) = D = \operatorname{Ann}_D(M)$이다.
   - *$r \ge 1$.* 구조 정리의 (6)에 의해 $\operatorname{Ann}_D(M) = \{0\}$이다. $(s + 1)$번째 성분이 $1 \in D$이고 나머지 성분이 $0$인 $z$를 잡으면, $az = 0$에서 $a \cdot 1 = 0$, 곧 $a = 0$이다. 따라서 $\operatorname{Ann}_D(z) = \{0\}$이다.
   - *$r = 0$, $s \ge 1$.* 구조 정리의 (6)에 의해 $\operatorname{Ann}_D(M) = d_sD$이다. $s$번째 성분이 $1 + d_sD \in D/d_sD$이고 나머지 성분이 $0$인 $z$를 잡자. 나머지 성분은 어떤 $a$를 곱해도 $0$이므로 $\operatorname{Ann}_D(z) = \operatorname{Ann}_D(1 + d_sD)$이고, 순환 가군과 소멸 아이디얼의 (5)에 의해 이것은 $d_sD$이다.

   세 경우 모두 원하는 $z$가 있다.

2. [[euclidean-domain|유클리드 정역]]의 (2)에 의해 $\mathbb{Z}$는 유클리드 정역이다. $2 \mid 2$이고 $2$는 $0$도 가역원도 아니므로 열 $2, 2$와 $r = 0$은 구조 정리의 조건을 만족하고, $M = \mathcal{Z}(2, 2; 0)$이다. 구조 정리의 (6)에 의해 $\operatorname{Ann}_{\mathbb{Z}}(M) = 2\mathbb{Z}$이다.

   *조건을 만족하는 원소.* 첫째 성분이 $1 + 2\mathbb{Z}$이고 둘째 성분이 $0$인 $x$는 1의 셋째 경우처럼 $\operatorname{Ann}_{\mathbb{Z}}(x) = \operatorname{Ann}_{\mathbb{Z}}(1 + 2\mathbb{Z}) = 2\mathbb{Z}$이다(가군의 유한 직합의 (11)과 순환 가군과 소멸 아이디얼의 (5)).

   *순환 가군이 아니다.* $M$이 순환 가군이라면 순환 가군과 소멸 아이디얼의 (4)에 의해 $M \cong \mathbb{Z}/2\mathbb{Z}$이다. [[division-theorem|나눗셈 정리]]에 의해 모든 정수 $c$는 $c = 2q + \rho$, $\rho \in \{0, 1\}$로 쓸 수 있고 $c - \rho \in 2\mathbb{Z}$이므로, $\mathbb{Z}/2\mathbb{Z}$의 원소는 $0 + 2\mathbb{Z}$와 $1 + 2\mathbb{Z}$ 둘뿐이다. 그런데 $M$에서 성분이 차례로 $(0 + 2\mathbb{Z}, 0 + 2\mathbb{Z})$, $(1 + 2\mathbb{Z}, 0 + 2\mathbb{Z})$, $(0 + 2\mathbb{Z}, 1 + 2\mathbb{Z})$인 세 원소는 $1 \notin 2\mathbb{Z}$이므로 서로 다르다. 원소가 셋 이상인 집합에서 원소가 둘 이하인 집합으로 가는 단사 함수는 없으므로 $M \not\cong \mathbb{Z}/2\mathbb{Z}$이고, $M$은 순환 가군이 아니다.
:::

:::exercise[두 겹의 직합이 동형인 두 가군]
$D$가 [[euclidean-domain|유클리드 정역]]이고 $M$, $N$이 유한생성 $D$-가군이라 하자. $M \oplus M \cong N \oplus N$이면 $M \cong N$임을 보여라.
:::

:::solution
[[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (6)에 의해 $M \oplus M$과 $N \oplus N$은 유한생성 가군이다.

*자유 계수.* $M$, $N$의 자유 계수를 $r_M$, $r_N$이라 하자. 같은 항목의 (6)에 의해 $M \oplus M$의 자유 계수는 $2r_M$, $N \oplus N$의 자유 계수는 $2r_N$이고, 같은 항목의 (2)의 마지막 문장에 의해 동형인 두 가군의 자유 계수는 같으므로 $2r_M = 2r_N$, 곧 $r_M = r_N$이다.

*셈 불변량.* $p$가 $D$의 기약원이고 $k$가 자연수라 하자. [[counting-invariants-of-modules|가군의 셈 불변량]]의 (4)에 의해
$$
\begin{aligned}
\beta_{p,k}(M \oplus M) &= 2\beta_{p,k}(M), \\
\beta_{p,k}(N \oplus N) &= 2\beta_{p,k}(N)
\end{aligned}
$$
이고, 같은 항목의 (3)에 의해 두 왼쪽은 같다. 따라서 $\beta_{p,k}(M) = \beta_{p,k}(N)$이다.

*결론.* [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (4)에 의해 $M$과 $N$은 불변 인자의 열을 갖고, 같은 항목의 (6)의 (iii)에서 (i)로 $M \cong N$이다.
:::

:::exercise[순환 가군을 첫째 셈 불변량으로 가르기]
$D$가 [[euclidean-domain|유클리드 정역]]이고 $M$이 유한생성 $D$-가군이라 하자.

1. $D$가 체가 아니면, $M$이 [[cyclic-module-and-annihilator|순환 가군]]인 것은 정확히 $D$의 모든 기약원 $p$에서 $\beta_{p,1}(M) \le 1$일 때임을 보여라.
2. $D$가 체 $F$이면 1의 동치가 깨짐을 $M = F^2$으로 보여라.
:::

:::solution
$\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것이고, $\mathcal{Z}(d; r)$과 구조 정리의 조건은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다. 구조 정리의 조건을 만족하는 $d$, $r$로 $M \cong \mathcal{Z}(d; r)$이면 셈 불변량의 (3)과 (7)에 의해
$$
\beta_{p,1}(M) = r + |\{i \le s : p \mid d_i\}|
$$
이다. 또 동형사상 $\varphi : M \to N$이 있고 $N = Dz$이면 $x \in M$은 $\varphi(x) = cz$인 $c$로 $x = \varphi^{-1}(cz) = c\varphi^{-1}(z)$이므로 $M = D\varphi^{-1}(z)$이다. 곧 순환 가군과 동형인 가군은 순환 가군이다.

1. *순환이면.* $M = Dx$이면 $M$은 길이 $1$인 열 $x$로 생성되므로, 구조 정리의 (3)에 의해 구조 정리의 조건을 만족하고 $s + r \le 1$인 $d$, $r$로 $M \cong \mathcal{Z}(d; r)$이다. 위 식에서 $\beta_{p,1}(M) \le r + s \le 1$이다.

   *셈 불변량이 $1$ 이하이면.* 구조 정리의 (2)로 $M \cong \mathcal{Z}(d; r)$이라 하자. 먼저 $D$에 기약원이 있다. $D$가 체가 아니므로 $0$이 아니고 가역원이 아닌 $a \in D$가 있고, [[elementary-divisors-of-modules|기본 인자 꼴]]의 (2)의 (i)에 의해 $a$의 소인수 꼴이 있으므로 그 첫 기약원을 잡으면 된다.

   - $s \ge 1$이면 같은 방법으로 $d_1$의 소인수 꼴의 첫 기약원 $p$를 잡자. $d_1$은 $q_1^{e_1} \cdots q_n^{e_n}$과 연관원이고 $e_1 \ge 1$이므로 $p = q_1 \mid d_1$이다. 구조 정리의 조건 $d_1 \mid d_2 \mid \cdots \mid d_s$에 의해 $p$는 모든 $d_i$를 나누고, $\beta_{p,1}(M) = r + s$이다. 가정에서 $r + s \le 1$이고, $s \ge 1$이므로 $s = 1$, $r = 0$이다.
   - $s = 0$이면 아무 기약원 $p$에서 $\beta_{p,1}(M) = r$이므로 $r \le 1$이다.

   따라서 $\mathcal{Z}(d; r)$은 영가군($s = r = 0$), $D/d_1D$ 하나의 직합($s = 1$, $r = 0$), $D$ 하나의 직합($s = 0$, $r = 1$) 가운데 하나이다. 영가군은 $D \cdot 0$이다. 뒤의 둘에서 하나뿐인 성분이 각각 $1 + d_1D$, $1$인 원소를 $z$라 하면, 원소 $y$의 성분이 $c + d_1D = c(1 + d_1D)$이거나 $c = c \cdot 1$이므로 $y = cz$이다. 따라서 $\mathcal{Z}(d; r)$은 순환 가군이고, 그와 동형인 $M$도 순환 가군이다.

2. $D = F$가 체이면 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (8)에 의해 $F$에는 기약원이 없으므로, "모든 기약원 $p$에서 $\beta_{p,1}(M) \le 1$"은 모든 유한생성 $F$-가군에서 성립한다. 그런데 $F^2$은 순환 가군이 아니다. $F^2$이 순환 가군이라면 1의 첫 문단처럼 구조 정리의 (3)에 의해 $s + r \le 1$인 $\mathcal{Z}(d; r)$과 동형이고, 체에는 $0$도 가역원도 아닌 원소가 없으므로 $s = 0$이다. 곧 $F^2 \cong F^r$, $r \le 1$이다. 그러나 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)에 의해 $F^2 = \mathcal{Z}(\,; 2)$의 자유 계수는 $2$이고 $F^r$의 자유 계수는 $r \le 1$이어서, 같은 항목의 (2)의 마지막 문장에 어긋난다.
:::

:::exercise[자유 계수를 셈 불변량에서 읽기]
$D$가 [[euclidean-domain|유클리드 정역]]이라 하자. [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (6)의 (iii)은 "자유 계수가 같고" 모든 셈 불변량이 같다는 조건이다.

1. $D$가 체가 아니면, 유한생성 $D$-가군 $M$, $M'$의 모든 셈 불변량 $\beta_{p,k}$가 같을 때 자유 계수도 같음을 보여라. 따라서 이때 $M \cong M'$이다.
2. $D$가 체 $F$이면 "자유 계수가 같고"를 뺄 수 없음을 보여라.
:::

:::solution
$\beta_{p,k}$는 [[counting-invariants-of-modules|가군의 셈 불변량]]의 것, 자유 계수는 [[torsion-free-finitely-generated-module-is-free|꼬임 없는 유한생성 가군은 자유]]의 (2)의 것, $\mathcal{Z}(d; r)$은 [[structure-theorem-invariant-factor-form|유한생성 가군의 구조 정리(불변 인자 꼴)]]의 것이다.

1. *기약원 하나.* 문제 5의 풀이 1처럼, $D$가 체가 아니므로 $0$도 가역원도 아닌 원소의 소인수 꼴([[elementary-divisors-of-modules|기본 인자 꼴]]의 (2)의 (i))에서 기약원 $p$ 하나를 잡는다.

   *큰 $k$에서는 자유 계수만 남는다.* 구조 정리의 (2)로 $M \cong \mathcal{Z}(d_1, \dots, d_s; r)$, $M' \cong \mathcal{Z}(d'_1, \dots, d'_{s'}; r')$이라 하자. 꼬임 없는 유한생성 가군은 자유의 (2)에 의해 $r$, $r'$은 각각 $M$, $M'$의 자유 계수이다. 각 $d_i \ne 0$에 셈 불변량의 (1)의 (i)을 써서 $d_i = p^{e_i}c_i$, $p \nmid c_i$인 $e_i \ge 0$을 잡고, $d'_i$에서도 같이 $e'_i$를 잡자.
   $$
   k = 1 + \sum_{i=1}^{s} e_i + \sum_{i=1}^{s'} e'_i
   $$
   로 두면 모든 $i$에서 $k > e_i$, $k > e'_i$이므로, 셈 불변량의 (1)의 (ii)에 의해 $p^k$는 어느 $d_i$, $d'_i$도 나누지 않는다. 셈 불변량의 (3), (7)에 의해 $\beta_{p,k}(M) = r$, $\beta_{p,k}(M') = r'$이다. 가정에서 두 값이 같으므로 $r = r'$이다.

   그러면 [[uniqueness-of-invariant-factors-of-modules|가군의 불변 인자의 유일성]]의 (6)의 (iii)의 두 조건이 모두 성립하므로 (i)에 의해 $M \cong M'$이다.

2. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (8)에 의해 체 $F$에는 기약원이 없다. 그래서 "모든 기약원 $p$와 자연수 $k$에서 $\beta_{p,k}(M) = \beta_{p,k}(M')$"은 아무 두 유한생성 $F$-가군에서 성립한다. 그런데 꼬임 없는 유한생성 가군은 자유의 (2)에 의해 $F = \mathcal{Z}(\,; 1)$과 $F^2 = \mathcal{Z}(\,; 2)$의 자유 계수는 $1$과 $2$이고, 같은 (2)의 마지막 문장에 의해 $F \not\cong F^2$이다. 따라서 $D$가 체이면 자유 계수의 조건을 뺄 수 없다.
:::
