---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-algebra
    loc: "A meta-observation about prime ideals 절(태그 05K7), algebra.tex:5105–5109 — 문제 '2의 거듭제곱을 곱해 12ℤ에 들어가는 정수의 열'의 I_n 은 출처가 정의하는 (I : a) = {x ∈ R | xa ∈ I} 를 I = J, a = xⁿ 에 쓴 것과 같은 집합이다"
added: 2026-12-03
---

:::exercise[2의 거듭제곱을 곱해 12ℤ에 들어가는 정수의 열]
$R$이 단위원을 갖는 가환환이고 $J$가 $R$의 아이디얼이며 $x \in R$이라 하자. $0$ 이상인 정수 $n$마다
$$
I_n = \{a \in R : x^n a \in J\}
$$
로 둔다.

1. 각 $I_n$은 $R$의 아이디얼이고 $I_0 = J$이며 $I_n \subseteq I_{n+1}$임을 보여라. 따라서 $n$번째 항이 $I_n$인 열은 $0$에서 시작하는 아이디얼의 오름차순 열이다.
2. $R = \mathbb{Z}$, $J = 12\mathbb{Z}$, $x = 2$일 때 모든 $I_n$을 구하라.
3. 2의 열에서 $n \ge N$인 모든 정수 $n$에서 $I_n = I_N$인 $0$ 이상의 정수 $N$ 가운데 가장 작은 것과, 이 열의 합집합 $U$를 구하라.
:::

:::solution
1. [[ideal|아이디얼]]의 (1)의 판정법을 쓴다. $x^n0 = 0 \in J$이므로([[ring-basic-properties|환의 기본 성질]]의 (1)) $0 \in I_n$이다. $a, b \in I_n$이면 같은 항목의 (4)에 의해 $x^n(a - b) = x^na - x^nb \in J$이므로 $a - b \in I_n$이다. $r \in R$, $a \in I_n$이면 $x^n(ra) = r(x^na) \in J$이므로 $ra \in I_n$이고, $R$은 가환환이므로 $ar = ra \in I_n$이다. 따라서 $I_n$은 $R$의 아이디얼이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (6)의 (i)에 의해 $x^0 = 1$이므로 $I_0 = \{a : a \in J\} = J$이다. $a \in I_n$이면 같은 (6)의 (i)에 의해 $x^{n+1}a = x(x^na) \in J$이므로 $a \in I_{n+1}$이다. 그러므로 $I_n$들은 [[ascending-chains-in-noetherian-rings|뇌터 환의 아이디얼의 오름차순 열]]의 뜻으로 $0$에서 시작하는 아이디얼의 오름차순 열이다.

2. $I_0 = 12\mathbb{Z}$, $I_1 = 6\mathbb{Z}$이고 $n \ge 2$이면 $I_n = 3\mathbb{Z}$임을 보인다. 환 $\mathbb{Z}$의 거듭제곱은 정수의 거듭제곱이다(가환환의 유한 곱의 (10)의 (i)).

   *가. $3 \mid 2^na$이면 $3 \mid a$이다.* $n$에 대한 귀납으로 보인다. $n = 0$이면 $2^0a = a$이다. $n$에서 성립하고 $3 \mid 2^{n+1}a = 2 \cdot (2^na)$라 하자. 먼저 $2 = 3k$인 정수 $k$는 없다. [[prime-number|소수]]의 (Z1)에 의해 정수 $k$는 $k \ge 1$이거나 $k \le 0$이고, $k \ge 1$이면 (Z3)에 의해 $3k \ge 3$, $k \le 0$이면 (Z2)에 의해 $3k \le 0$이기 때문이다. 같은 항목에 의해 $3$의 양의 약수 $d$는 $1 \le d \le 3$이고, 방금 본 대로 $2 \nmid 3$이므로 $3$의 양의 약수는 $1$과 $3$뿐이어서 $3$은 소수이다. [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $3 \mid 2$이거나 $3 \mid 2^na$인데, 앞의 것은 성립하지 않으므로 $3 \mid 2^na$이고, 귀납 가정에 의해 $3 \mid a$이다.

   *나. 포함 $\subseteq$.* $a \in I_n$이면 $2^na = 12m$인 정수 $m$이 있다. $12 = 3 \cdot 4$이므로 $3 \mid 2^na$이고, 가에 의해 $a = 3b$인 정수 $b$가 있다. $3(2^nb) = 3(4m)$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $2^nb = 4m$이다. $n = 0$이면 $b = 4m$이고 $a = 12m \in 12\mathbb{Z}$이다. $n = 1$이면 $2b = 2(2m)$에서 소거하면 $b = 2m$이고 $a = 6m \in 6\mathbb{Z}$이다. $n \ge 2$이면 $a = 3b \in 3\mathbb{Z}$이다.

   *다. 포함 $\supseteq$.* $I_0 = J = 12\mathbb{Z}$는 1에서 보였다. $a = 6k$이면 $2a = 12k \in J$이므로 $6\mathbb{Z} \subseteq I_1$이다. $n \ge 2$이고 $a = 3k$이면 가환환의 유한 곱의 (6)의 (ii)에 의해 $2^n = 2^{n-2}2^2$이므로 $2^na = 12(2^{n-2}k) \in J$이고, $3\mathbb{Z} \subseteq I_n$이다.

3. 2에 의해 $N = 2$이면 $n \ge 2$에서 $I_n = 3\mathbb{Z} = I_2$이다. $N = 0$이나 $N = 1$은 안 된다. $3 \in I_2$이지만 $3 \notin 6\mathbb{Z}$이고 $3 \notin 12\mathbb{Z}$이기 때문이다. $3 = 6k$나 $3 = 12k$이면 $3 = 2(3k)$나 $3 = 2(6k)$가 짝수인데 $3 = 2 \cdot 1 + 1$은 홀수여서 [[even-and-odd|짝수와 홀수]]에서 받아들인 "둘 다인 정수는 없다"에 어긋난다. 그러면 $I_2 \ne I_1$이고 $I_2 \ne I_0$이다. 따라서 가장 작은 $N$은 $2$이다. [[ascending-chains-in-noetherian-rings|뇌터 환의 아이디얼의 오름차순 열]]의 (3)에 의해 이 $N$에 대하여 $I_N = U$이므로 $U = 3\mathbb{Z}$이다. [[noetherian-ring|뇌터 환]]의 (1)에 의해 $\mathbb{Z}$는 뇌터 환이므로, 같은 (3)이 미리 말하는 대로 이 열은 멈춘다.
:::

:::exercise[계수의 환과 다항식환의 뇌터 성질]
$R$이 단위원을 갖는 가환환이라 하자.

1. $R[X]$가 뇌터 환이면 $R$도 뇌터 환임을 보여라.
2. $R$이 뇌터 환인 것은 정확히 $R[X]$가 뇌터 환일 때임을 보여라.
3. [[non-noetherian-ring-example|뇌터 환이 아닌 환]]의 환 $R$을 이 문제에서 $A$로 쓰자. $A$를 계수의 환으로 하는 다항식환 $A[X]$는 뇌터 환이 아님을 보여라.
:::

:::solution
1. [[polynomial-ring|다항식환]]의 (1)에 의해 $R[X]$는 단위원을 갖는 가환환이다. [[evaluation-homomorphism|대입 준동형]]의 (2)에 의해 $f$에 $f(0)$을 대응시키는 함수 $\varepsilon : R[X] \to R$는 환 준동형이다. $c \in R$이면 같은 항목의 (1)에 의해 상수 다항식 $c$에서 $\varepsilon(c) = c$이므로 $\varepsilon$은 전사이다. [[ring-basic-properties|환의 기본 성질]]의 (7)에 의해 $0 \ne 1$이므로 $R \ne \{0\}$이다. [[quotient-of-noetherian-ring|뇌터 환의 몫환과 준동형의 상]]의 (1)을 뇌터 환 $R[X]$와 전사인 환 준동형 $\varepsilon$에 쓰면 $R$은 뇌터 환이다.

2. $R$이 뇌터 환이면 [[hilbert-basis-theorem|힐베르트 기저 정리]]의 (2)에 의해 $R[X]$는 뇌터 환이다. 거꾸로는 1이다.

3. 뇌터 환이 아닌 환의 (1)에 의해 $A$는 단위원을 갖는 가환환이고, (2)에 의해 뇌터 환이 아니다. $A[X]$가 뇌터 환이라면 1에 의해 $A$가 뇌터 환이 되어 어긋난다. 따라서 $A[X]$는 뇌터 환이 아니다.
:::

:::exercise[두 뇌터 환의 직곱]
$R_1$과 $R_2$가 단위원을 갖는 가환환이고 $R = R_1 \times R_2$가 [[direct-product-of-rings|환의 직곱]]이라 하자.

1. $R$이 뇌터 환이면 $R_1$과 $R_2$가 뇌터 환임을 보여라.
2. $R_1$과 $R_2$가 뇌터 환이면 $R$이 뇌터 환임을 보여라.
3. $\mathbb{Z} \times \mathbb{R}[X]$는 뇌터 환이고, [[non-noetherian-ring-example|뇌터 환이 아닌 환]]의 환 $R$을 $A$로 쓸 때 $A \times \mathbb{Z}$는 뇌터 환이 아님을 보여라.
:::

:::solution
[[direct-product-of-rings|환의 직곱]]의 (2)에 의해 $R$은 단위원 $(1, 1)$을 갖는 가환환이고, (3)에 의해 사영 $p_1 : R \to R_1$, $p_2 : R \to R_2$는 전사인 환 준동형이다. 곱은 성분마다 하므로 $(x, y)(1, 0) = (x, 0)$이고 $(x, y)(0, 1) = (0, y)$이다([[ring-basic-properties|환의 기본 성질]]의 (1)).

1. [[ring-basic-properties|환의 기본 성질]]의 (7)에 의해 $R_1 \ne \{0\}$, $R_2 \ne \{0\}$이다. [[quotient-of-noetherian-ring|뇌터 환의 몫환과 준동형의 상]]의 (1)을 $p_1$, $p_2$에 쓰면 $R_1$과 $R_2$는 뇌터 환이다.

2. $K$가 $R$의 아이디얼이라 하자. [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (6)의 (i)에 의해 $I = p_1(K)$는 $R_1$의 아이디얼이고 $J = p_2(K)$는 $R_2$의 아이디얼이다. $R_1$, $R_2$가 뇌터 환이므로 $I = a_1R_1 + \cdots + a_mR_1$, $J = b_1R_2 + \cdots + b_nR_2$인 $0$ 이상의 정수 $m$, $n$과 원소의 열이 있다.

   *생성원을 $K$ 안으로 옮기기.* 같은 항목의 (1)에 의해 $a_k \in I = p_1(K)$이므로 $p_1(z) = a_k$인 $z \in K$가 있고, $z = (a_k, y)$로 쓰면 $(a_k, 0) = z(1, 0) \in K$이다. 같은 방법으로 $(0, b_j) \in K$이다. $1 \le k \le m$이면 $c_k = (a_k, 0)$, $1 \le j \le n$이면 $c_{m+j} = (0, b_j)$인 $R$의 원소의 열 $c_1, \dots, c_{m+n}$을 두고 $G = c_1R + \cdots + c_{m+n}R$이라 하자. 모든 $c_t$가 $K$에 속하므로 (1)에 의해 $G \subseteq K$이다.

   *$K \subseteq G$.* (6)의 (i)에 의해 $p_1(G)$는 $R_1$의 아이디얼이고, (1)에 의해 $c_k \in G$이므로 $a_k = p_1(c_k) \in p_1(G)$이다. 다시 (1)에 의해 $I \subseteq p_1(G)$이다. 같은 방법으로 $J \subseteq p_2(G)$이다. 이제 $(x, y) \in K$라 하자. $x = p_1(x, y) \in I \subseteq p_1(G)$이므로 $p_1(g) = x$인 $g \in G$가 있고, $g = (x, y')$로 쓰면 $(x, 0) = g(1, 0) \in G$이다. 같은 방법으로 $(0, y) \in G$이다. $G$는 덧셈에 닫혀 있으므로 $(x, y) = (x, 0) + (0, y) \in G$이다.

   따라서 $K = G$는 유한생성이고, $R$은 뇌터 환이다.

3. [[noetherian-ring|뇌터 환]]의 (1)에 의해 $\mathbb{Z}$와 $\mathbb{R}[X]$는 뇌터 환이므로([[field|가역원과 체]]의 (4)) 2에 의해 $\mathbb{Z} \times \mathbb{R}[X]$는 뇌터 환이다. [[non-noetherian-ring-example|뇌터 환이 아닌 환]]의 (1), (2)에 의해 $A$는 단위원을 갖는 가환환이고 뇌터 환이 아니므로, 1에 의해 $A \times \mathbb{Z}$는 뇌터 환이 아니다.
:::

:::exercise[ℤ₆[X]의 아이디얼의 최고차계수 아이디얼과 생성원]
$\mathbb{Z}_6[X]$에서 열 $[2]X, [3]$으로 생성한 아이디얼
$$
I = [2]X\,\mathbb{Z}_6[X] + [3]\,\mathbb{Z}_6[X]
$$
를 생각한다. $L_n(I)$는 [[hilbert-basis-theorem|힐베르트 기저 정리]]의 (1)의 것이다.

1. $L_0(I) = \{[0], [3]\}$임을 보여라.
2. $n \ge 1$이면 $L_n(I) = \mathbb{Z}_6$임을 보여라.
3. 힐베르트 기저 정리의 (2)를 써서 $I = [3]\,\mathbb{Z}_6[X] + X\,\mathbb{Z}_6[X]$임을 보여라.
4. $I$가 $\mathbb{Z}_6[X]$의 진아이디얼임을 보여라.
:::

:::solution
[[ring-examples|환의 예]]의 (3)에 의해 $\mathbb{Z}_6$은 단위원 $[1]$을 갖는 가환환이고, 계산은 $[a] + [b] = [a + b]$, $[a][b] = [ab]$로 한다. [[noetherian-ring|뇌터 환]]의 (3)에 의해 $\mathbb{Z}_6$은 뇌터 환이다. $P = \mathbb{Z}_6[X]$로 쓴다. [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 정의와 (1)에 의해 $I$의 원소는 $[2]Xg + [3]h$ ($g, h \in P$) 꼴이고 $[2]X \in I$, $[3] \in I$이다.

1. $f = [2]Xg + [3]h \in I$라 하자. [[polynomial-ring|다항식환]]의 (2), (3)의 (iii), (4)의 (i)에 의해 $\operatorname{coef}_0(f) = [2]\operatorname{coef}_0(Xg) + [3]\operatorname{coef}_0(h) = [3]\operatorname{coef}_0(h)$이다. $\operatorname{coef}_0(h) = [k]$이면 $[3][k] = [3k]$이고, $k$가 짝수이면 $3k$는 $6$의 배수여서 $[3k] = [0]$, $k$가 홀수 $2l + 1$이면 $3k = 6l + 3$이어서 $[3k] = [3]$이다([[even-and-odd|짝수와 홀수]]에서 받아들인 사실로 모든 정수는 짝수이거나 홀수이다). 따라서 $I$의 모든 원소의 상수항은 $[0]$이나 $[3]$이고 $L_0(I) \subseteq \{[0], [3]\}$이다. 거꾸로 $[3] \in I$는 상수 다항식이므로 $0$이거나 차수가 $0$ 이하이고 상수항이 $[3]$이어서 $[3] \in L_0(I)$이며, 힐베르트 기저 정리의 (1)의 (i)에 의해 $L_0(I)$는 아이디얼이므로 $[0] \in L_0(I)$이다.

2. $[3] \in I$이고 $I$는 아이디얼이므로 $[3]X \in I$이다. $[2]X \in I$이므로 $[5]X = [3]X + [2]X \in I$이다. [[degree-of-a-polynomial|다항식의 차수]]의 (1)과 다항식환의 (3)의 (iii), (4)의 (iii)에 의해 $[5]X$는 $1$차 계수가 $[5]$이고 $k > 1$이면 $k$차 계수가 $[0]$이며, [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $[5] \ne [0]$이므로 차수가 $1$이다. 따라서 $[5] \in L_1(I)$이다. $L_1(I)$는 아이디얼이고 $[5][5] = [25] = [1]$이므로 $[1] \in L_1(I)$이며, [[ideal|아이디얼]]의 (4)에 의해 $L_1(I) = \mathbb{Z}_6$이다. $n \ge 1$이면 힐베르트 기저 정리의 (1)의 (ii)와 [[ascending-chains-in-noetherian-rings|뇌터 환의 아이디얼의 오름차순 열]]의 (1)에 의해 $\mathbb{Z}_6 = L_1(I) \subseteq L_n(I)$이므로 $L_n(I) = \mathbb{Z}_6$이다.

3. 2에 의해 $n \ge 1$인 모든 정수 $n$에서 $L_n(I) = L_1(I)$이므로 힐베르트 기저 정리의 (2)에서 $N = 1$로 둘 수 있다. $X = [5]X \cdot [5]$이므로 $X \in I$이고, 열 $g_1 = [3]$, $g_2 = X$는 $I$의 원소의 열이다. $G = [3]P + XP$로 두고 (2)의 조건을 확인한다.
   - $k = 0$: 1에 의해 $c \in L_0(I)$는 $[0]$이나 $[3]$이다. $c = [0]$이면 영다항식 $0 \in G$가, $c = [3]$이면 상수 다항식 $[3] \in G$가 "$0$이거나 차수가 $0$ 이하이고 상수항이 $c$"를 만족한다.
   - $k = 1$: $c \in L_1(I) = \mathbb{Z}_6$이면 $f = Xc \in XP \subseteq G$이다. 다항식환의 (3)의 (iii)과 (4)의 (iii)에 의해 $\operatorname{coef}_1(f) = c$이고 $n \ne 1$이면 $\operatorname{coef}_n(f) = 0$이므로, 다항식의 차수의 (1)에 의해 $f$는 $0$이거나 차수가 $1$ 이하이다.

   힐베르트 기저 정리의 (2)에 의해 $I = G = [3]P + XP$이다.

4. $[1] \in I$라 하자. 상수 다항식 $[1]$은 차수가 $0$ 이하이고 상수항이 $[1]$이므로 $[1] \in L_0(I)$가 되어, 1과 법 n의 정수의 (1)에 의해 $[1] \notin \{[0], [3]\}$인 것과 어긋난다. 따라서 $1 \notin I$이고 [[ideal|아이디얼]]의 (4)에 의해 $I$는 진아이디얼이다.
:::

:::exercise[상수항을 취하는 준동형과 몫환 R/J]
[[non-noetherian-ring-example|뇌터 환이 아닌 환]]의 환 $R$과 아이디얼 $J$를 쓴다. 곧 $R$은 상수항이 정수인 유리수 계수 다항식 전체이고, $J$는 상수항이 $0$인 유리수 계수 다항식 전체이다.

1. $f \in R$에 $\operatorname{coef}_0(f)$를 대응시키는 함수 $\varepsilon : R \to \mathbb{Z}$는 전사인 환 준동형이고 $\operatorname{Ker} \varepsilon = J$임을 보여라.
2. $J$는 $R$의 진아이디얼이고 몫환 $R/J$는 뇌터 환임을 보여라.
3. 1, 2와 뇌터 환이 아닌 환의 (2)로부터, 진아이디얼 $I$에 대하여 $R/I$가 뇌터 환이라는 것만으로는 $R$이 뇌터 환이라 할 수 없음을 설명하라.
:::

:::solution
[[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Z}$는 $1$을 포함하는 체 $\mathbb{Q}$의 부분환이고, [[subring|부분환]]의 (1)에 의해 정수끼리의 합과 곱은 $\mathbb{Q}$에서 계산한 것과 $\mathbb{Z}$에서 계산한 것이 같다. 뇌터 환이 아닌 환의 (1)에 의해 $R$은 $\mathbb{Q}[X]$의 부분환이므로 $R$의 합과 곱은 $\mathbb{Q}[X]$의 것이다.

1. $R$의 정의에 의해 $f \in R$이면 $\operatorname{coef}_0(f) \in \mathbb{Z}$이므로 $\varepsilon$은 $R$에서 $\mathbb{Z}$로의 함수이다. $f, g \in R$이면 [[polynomial-ring|다항식환]]의 합의 정의에 의해 $\operatorname{coef}_0(f + g) = \operatorname{coef}_0(f) + \operatorname{coef}_0(g)$이고, 곱의 정의와 [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해
   $$
   \begin{aligned}
   \operatorname{coef}_0(fg) &= \sum_{k=0}^{0} \operatorname{coef}_k(f) \\
   &\qquad \cdot \operatorname{coef}_{0-k}(g) \\
   &= \operatorname{coef}_0(f)\operatorname{coef}_0(g)
   \end{aligned}
   $$
   이다. 따라서 $\varepsilon$은 [[ring-homomorphism|환 준동형]]이다. 정수 $n$이 주어지면 뇌터 환이 아닌 환의 (1)에 의해 상수 다항식 $n$이 $R$에 들고, 다항식환의 (3)에 의해 그 상수항은 $n$이므로 $\varepsilon$은 전사이다. $\operatorname{Ker} \varepsilon$는 $\operatorname{coef}_0(f) = 0$인 $f \in R$ 전체이다. 뇌터 환이 아닌 환의 (2)에 의해 $J \subseteq R$이므로 $J$의 원소는 이 조건을 만족하는 $R$의 원소이고, 거꾸로 이 조건을 만족하는 $f \in R \subseteq \mathbb{Q}[X]$는 $J$의 정의에 의해 $J$에 든다. 따라서 $\operatorname{Ker} \varepsilon = J$이다.

2. 뇌터 환이 아닌 환의 (2)에 의해 $J$는 $R$의 아이디얼이다. $\varepsilon(1) = 1 \ne 0$이므로 $1 \notin \operatorname{Ker} \varepsilon = J$이고, [[ideal|아이디얼]]의 (4)에 의해 $J$는 진아이디얼이다. [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (1)에 의해 $R/J$는 단위원을 갖는 가환환이다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)을 전사인 $\varepsilon$에 쓰면 $R/J \cong \mathbb{Z}$이고, [[ring-homomorphism|환 준동형]]의 (6)의 (iv)에 의해 $\mathbb{Z} \cong R/J$이다. [[noetherian-ring|뇌터 환]]의 (1)에 의해 $\mathbb{Z}$는 뇌터 환이므로, [[quotient-of-noetherian-ring|뇌터 환의 몫환과 준동형의 상]]의 (3)에 의해 $R/J$는 뇌터 환이다.

3. 2에 의해 $R/J$는 뇌터 환이지만, 뇌터 환이 아닌 환의 (2)에 의해 $R$은 뇌터 환이 아니다. 그러므로 "$R/I$가 뇌터 환이면 $R$이 뇌터 환이다"는 이 $R$, $I = J$에서 거짓이다. 뇌터 환의 몫환과 준동형의 상의 (2)는 거꾸로, $R$이 뇌터 환일 때 그 진아이디얼로 나눈 몫환이 뇌터 환이라고만 말한다. 이 예에서 $J$는 유한생성이 아니므로(뇌터 환이 아닌 환의 (2)), 몫환이 뇌터 환이어도 나눈 아이디얼 쪽에서 유한생성이 깨질 수 있다.
:::
