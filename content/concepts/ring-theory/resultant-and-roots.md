---
title: 근으로 쓴 종결식
title_en: The Resultant in Terms of Roots
aliases: [종결식과 근, 종결식의 곱셈 공식, 근의 차의 곱, resultant and roots, multiplicativity of the resultant]
kind: theorem
field: ring-theory
msc: ["13P15", "12D05"]
level: undergrad
proof: full
summary: 일차인수 X − r 을 하나 떼어 내면 종결식에서 g(r) 이 하나 떨어져 나온다는 것을 증명한다. 그래서 f 가 일차식의 곱이면 종결식은 g 에 f 의 근을 모두 넣어 곱한 값이고, g 도 그러면 두 다항식의 근의 차를 모두 곱한 값이다. 이것으로 종결식이 다항식의 곱을 값의 곱으로 바꾼다는 것을 보인다.
requires: [function, mathematical-induction, ring, ring-homomorphism, integral-domain, field, field-of-fractions, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, product-over-a-finite-set-in-a-commutative-ring, finite-set, cartesian-product, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, factor-theorem-for-polynomials, splitting-field, matrix-over-a-ring, matrix-product-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, invertible-matrix-over-a-domain, sylvester-matrix-and-resultant]
sources:
  - ref: mathlib4-polynomial-discriminant
    loc: "Mathlib/RingTheory/Polynomial/Resultant/Basic.lean:372 (resultant_X_sub_C_left), 390 (resultant_X_sub_C_right), 400–404 (resultant_eq_prod_roots_sub), 475–477 (resultant_eq_prod_eval), 552–574 (resultant_mul_right), 578 (resultant_mul_left), 663–666 (resultant_pow_right)"
    checked: original
    note: "출처의 resultant_eq_prod_eval 은 정역 위에서 일차식의 곱으로 분해되는 f 와 g 의 종결식이 f 의 최고차계수의 n제곱과 g 에 f 의 근을 넣은 값의 곱이라는 것으로, (2)에 해당한다. resultant_eq_prod_roots_sub 는 체 위의 분해되는 두 모닉 다항식에서 근의 차의 곱이라는 것으로, (3)의 둘째 식에서 a = b = 1 인 경우이다. 곱셈 공식 resultant_mul_right 는 아무 가환환에서 g 의 형식적 차수를 실제 차수로 두고 진술하며, 분해체로 옮겨 근으로 쓴 식을 비교하는 증명을 쓴다. 이 항목의 (4)도 이 길을 따르되 정역 위에서, 형식적 차수가 실제 차수보다 큰 경우와 f = 0, m = 0 인 경우까지 진술한다. (1)은 X − r 과의 종결식(resultant_X_sub_C_left)과 resultant_mul_left 를 거듭 쓴 것과 같은 내용이다. 확인 질문 '$\\mathfrak{R}_{m,2n}(f, g^2)$은 $\\mathfrak{R}_{m,n}(f, g)$로 어떻게 쓰는가?'는 resultant_pow_right 에서 거듭제곱이 2 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$D$가 [[integral-domain|정역]]이고 $m$, $n$이 $m + n \ge 1$인 $0$ 이상인 정수라 하자. $f, g \in D[X]$이고 $f$는 $0$이거나 차수가 $m$ 이하, $g$는 $0$이거나 차수가 $n$ 이하이다. 종결식 $\mathfrak{R}_{m,n}$과 형식적 차수는 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]의 것, 대입한 값은 [[evaluation-homomorphism|대입 준동형]]의 것, 열의 곱과 빈 곱 $1$, 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것, 유한집합 위의 곱 $\prod$는 [[product-over-a-finite-set-in-a-commutative-ring|가환환 값의 유한집합 위의 곱]]의 것이다. $a, b \in D$이고 $r_1, \dots, r_m$과 $s_1, \dots, s_n$은 $D$의 원소의 열이다. 다음이 성립한다.

1. (일차인수 하나 떼기) $m \ge 1$, $m + n \ge 2$이고 $r \in D$이며, $f_1 \in D[X]$가 $0$이거나 차수가 $m - 1$ 이하이고 $f = (X - r)f_1$이라 하자. 그러면
   $$
   \mathfrak{R}_{m,n}(f, g) = g(r)\, \mathfrak{R}_{m-1,n}(f_1, g)
   $$
   이다.
2. ($f$의 근) $f = a(X - r_1) \cdots (X - r_m)$이면
   $$
   \mathfrak{R}_{m,n}(f, g) = a^n\, g(r_1) \cdots g(r_m)
   $$
   이다.
3. ($g$의 근과 두 쪽의 근) $g = b(X - s_1) \cdots (X - s_n)$이면
   $$
   \begin{aligned}
   &\mathfrak{R}_{m,n}(f, g) \\
   &\quad = (-1)^{mn}\, b^m\, f(s_1) \cdots f(s_n)
   \end{aligned}
   $$
   이다. 또 $f = a(X - r_1) \cdots (X - r_m)$이기도 하면
   $$
   \begin{aligned}
   &\mathfrak{R}_{m,n}(f, g) \\
   &\quad = a^n b^m \prod_{(i,j) \in W} (r_i - s_j)
   \end{aligned}
   $$
   이다. 여기서 $W = \{1, \dots, m\} \times \{1, \dots, n\}$이다.
4. (곱셈 공식)
   - (i) $n' \ge 0$, $m + n' \ge 1$이고 $g' \in D[X]$가 $0$이거나 차수가 $n'$ 이하이면
     $$
     \begin{aligned}
     &\mathfrak{R}_{m,n+n'}(f, gg') \\
     &\quad = \mathfrak{R}_{m,n}(f, g) \\
     &\qquad \cdot \mathfrak{R}_{m,n'}(f, g')
     \end{aligned}
     $$
     이다.
   - (ii) $m' \ge 0$, $m' + n \ge 1$이고 $f' \in D[X]$가 $0$이거나 차수가 $m'$ 이하이면
     $$
     \begin{aligned}
     &\mathfrak{R}_{m+m',n}(ff', g) \\
     &\quad = \mathfrak{R}_{m,n}(f, g) \\
     &\qquad \cdot \mathfrak{R}_{m',n}(f', g)
     \end{aligned}
     $$
     이다. 여기서 $f'$는 $f$와 다른 다항식의 이름이고 도함수가 아니다.
:::

:::english
Let $D$ be an integral domain and let $m$, $n$ be integers $\ge 0$ with $m + n \ge 1$. Let $f, g \in D[X]$, where $f$ is zero or of degree at most $m$ and $g$ is zero or of degree at most $n$. The resultant $\mathfrak{R}_{m,n}$, formal degrees, values, products of sequences (the empty product is $1$), powers and products $\prod$ over finite sets are those of the corresponding entries. Let $a, b \in D$, and let $r_1, \dots, r_m$ and $s_1, \dots, s_n$ be sequences of elements of $D$. The following hold.

1. (Splitting off one linear factor) Let $m \ge 1$, $m + n \ge 2$, $r \in D$, let $f_1 \in D[X]$ be zero or of degree at most $m - 1$, and let $f = (X - r)f_1$. Then
   $$
   \mathfrak{R}_{m,n}(f, g) = g(r)\, \mathfrak{R}_{m-1,n}(f_1, g).
   $$
2. (Roots of $f$) If $f = a(X - r_1) \cdots (X - r_m)$, then
   $$
   \mathfrak{R}_{m,n}(f, g) = a^n\, g(r_1) \cdots g(r_m).
   $$
3. (Roots of $g$, and of both) If $g = b(X - s_1) \cdots (X - s_n)$, then
   $$
   \begin{aligned}
   &\mathfrak{R}_{m,n}(f, g) \\
   &\quad = (-1)^{mn}\, b^m\, f(s_1) \cdots f(s_n).
   \end{aligned}
   $$
   If moreover $f = a(X - r_1) \cdots (X - r_m)$, then
   $$
   \begin{aligned}
   &\mathfrak{R}_{m,n}(f, g) \\
   &\quad = a^n b^m \prod_{(i,j) \in W} (r_i - s_j),
   \end{aligned}
   $$
   where $W = \{1, \dots, m\} \times \{1, \dots, n\}$.
4. (Multiplicativity)
   - (i) If $n' \ge 0$, $m + n' \ge 1$ and $g' \in D[X]$ is zero or of degree at most $n'$, then
     $$
     \begin{aligned}
     &\mathfrak{R}_{m,n+n'}(f, gg') \\
     &\quad = \mathfrak{R}_{m,n}(f, g) \\
     &\qquad \cdot \mathfrak{R}_{m,n'}(f, g').
     \end{aligned}
     $$
   - (ii) If $m' \ge 0$, $m' + n \ge 1$ and $f' \in D[X]$ is zero or of degree at most $m'$, then
     $$
     \begin{aligned}
     &\mathfrak{R}_{m+m',n}(ff', g) \\
     &\quad = \mathfrak{R}_{m,n}(f, g) \\
     &\qquad \cdot \mathfrak{R}_{m',n}(f', g).
     \end{aligned}
     $$
     Here $f'$ is the name of another polynomial, not a derivative.
:::

## 직관

$f$의 근을 모두 알면 $f$와 $g$에 공통근이 있는지는 $g$에 그 근을 하나씩 넣어 보면 압니다. 넣은 값을 모두 곱하면 검사를 한 번에 할 수 있습니다. 곱이 $0$이면 어떤 근이 $g$의 근이기도 합니다. (2)는 종결식이 바로 이 곱이라고 말합니다. 놀라운 점은 근을 몰라도 계수의 행렬식으로 이 곱을 계산할 수 있다는 것입니다.

$f$의 최고차계수가 $a$이면 $a^n$이 앞에 붙습니다. 실베스터 행렬에 $f$의 행이 $n$개 있기 때문입니다. $f$와 $g$의 근을 모두 알면 (3)의 둘째 식처럼 근의 차를 모두 곱한 꼴이 되고, $f$와 $g$의 역할을 바꾸면 차 $mn$개의 부호가 모두 뒤집혀 $(-1)^{mn}$이 나옵니다.

(4)는 (2)를 보면 자연스럽습니다. $gg'$에 $r_i$를 넣은 값은 $g(r_i)g'(r_i)$이니 곱을 둘로 가르면 됩니다. $f$의 근이 $D$에 없어도 근이 모두 들어 있는 더 큰 체로 옮겨 계산하면 같은 등식을 얻습니다.

## 증명

:::idea
(1)은 다항식을 $X$의 거듭제곱 대신 $(X - r)X^{N-2}, \dots, X - r, 1$로 나타낸다. $f$의 행은 모두 $X - r$의 배수라 마지막 자리가 $0$이고, $g$의 행도 하나만 빼고 $X - r$의 배수로 바꿀 수 있다. 남은 하나의 마지막 자리가 $g(r)$이다. (2)는 (1)을 되풀이하고, (4)는 $f$가 분해되는 체로 옮겨 (2)를 쓴다.
:::

:::hint
$X^{i}g$의 행에서 $X^{i-1}g$의 행의 $r$배를 빼면 어떤 다항식의 행이 되나요?
:::

:::hint
(4)에서 $f$의 $m$차 계수가 $0$이면 형식적 차수를 하나 낮출 수 있습니다. 세 종결식에서 각각 무엇이 곱해지는지 비교해 보세요.
:::

:::proof
"종결식 항목"은 [[sylvester-matrix-and-resultant|실베스터 행렬과 종결식]]을, "행렬식 함수"는 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]를 뜻한다. $\mathsf{c}_N$은 종결식 항목의 계수 행이다.

**쓸 사실.** $K$가 자연수라 하자.

*(가)* $B \in M_{K \times K}(D)$의 마지막 열의 성분이 모두 $0$이면 $\det B = 0$이다. $K$에 대한 귀납법을 쓴다. $K = 1$이면 $\det B$는 하나뿐인 성분 $0$이다. $K \ge 2$이면 모든 소행렬 $B^{(j,1)}$의 마지막 열은 $B$의 마지막 열에서 성분 하나를 뺀 것이므로 모두 $0$이고, 귀납 가정과 첫째 열 전개([[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 (2))에 의해 $\det B = 0$이다.

*(나)* $S \in M_{K \times K}(D)$, $w \in D^K$, $c \in D$이고 $B \in M_{(K+1) \times (K+1)}(D)$가
$$
B = \begin{pmatrix} S & 0 \\ w & c \end{pmatrix},
$$
곧 $j \le K$이면 $j$번째 행이 $S$의 $j$번째 행 뒤에 $0$을 붙인 것이고 마지막 행이 $w$ 뒤에 $c$를 붙인 것이면 $\det B = c \det S$이다. $K$에 대한 귀납법을 쓴다. $K = 1$이면 $\det B = s_{1,1}c - w_1 \cdot 0$이다. $K \ge 2$라 하자. $j \le K$이면 $B^{(j,1)}$은 $S^{(j,1)}$, $w$에서 첫 값을 뺀 것, $c$로 만든 같은 꼴의 행렬이므로 귀납 가정에 의해 $\det B^{(j,1)} = c \det S^{(j,1)}$이다. $B^{(K+1,1)}$은 마지막 열의 성분이 모두 $0$이므로 (가)에 의해 행렬식이 $0$이다. 첫째 열 전개에 의해 $\det B = \sum_{j=1}^{K} (-1)^{j+1} s_{j,1}\, c \det S^{(j,1)} = c \det S$이다.

**1의 증명.** $N = m + n \ge 2$라 하자. [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (1)과 (3)에 의해 $g = (X - r)p + g(r)$이고 $p \in D[X]$는 $0$이거나 차수가 $n - 1$ 이하이다($n = 0$이면 $g$가 상수 다항식이므로 $p = 0$이다).

*행 바꾸기.* $\operatorname{Sylv}_{m,n}(f, g)$에서 $i = 1, \dots, m - 1$의 차례로 $X^{m-i}g$의 행에서 바로 아래에 있는 $X^{m-i-1}g$의 행의 $r$배를 뺀다. $i$번째 단계에서 바로 아래의 행은 아직 바뀌지 않았으므로, 그 행은 $X^{m-i}g - rX^{m-i-1}g = (X - r)X^{m-i-1}g$의 계수 행이 된다. 행렬식 함수의 (2)의 (ii)에 의해 행렬식은 바뀌지 않는다. 얻은 행렬을 $A$라 하면 $\det A = \mathfrak{R}_{m,n}(f, g)$이다. $1 \le j \le n$에서 $h_j = X^{n-j}f_1$, $1 \le i \le m - 1$에서 $h_{n+i} = X^{m-1-i}g$로 두면, $j \le N - 1$일 때 $A$의 $j$번째 행은 $\mathsf{c}_N((X - r)h_j)$이고 마지막 행은 $\mathsf{c}_N(g)$이다. $h_j$는 모두 $0$이거나 차수가 $N - 2$ 이하이고, $j$번째 행이 $\mathsf{c}_{N-1}(h_j)$인 행렬은 $S = \operatorname{Sylv}_{m-1,n}(f_1, g)$이다.

*곱으로 쓰기.* $C \in M_{N \times N}(D)$를, $l \le N - 1$이면 $l$번째 행이 $\mathsf{c}_N((X - r)X^{N-1-l}) = e_l - re_{l+1}$이고 마지막 행이 $\mathsf{c}_N(1) = e_N$인 행렬이라 하자. $C$는 대각성분이 모두 $1$인 위삼각행렬이므로 $\det C = 1$이다(행렬식 함수의 (5)의 (ii)). $h$가 $0$이거나 차수가 $N - 2$ 이하이고 $c \in D$이면
$$
\begin{aligned}
&(X - r)h + c = c \cdot 1 \\
&\ + \sum_{l=1}^{N-1} \operatorname{coef}_{N-1-l}(h) \\
&\qquad \cdot (X - r)X^{N-1-l}
\end{aligned}
$$
이므로, $\mathsf{c}_N((X - r)h + c)$는 $\mathsf{c}_{N-1}(h)$ 뒤에 $c$를 붙인 열의 값들을 계수로 하는 $C$의 행들의 일차결합이다. $n - 1 \le N - 2$이므로 $p$에도 이것을 쓸 수 있다. 따라서 $A = BC$이고, $B$는 $S$, $w = \mathsf{c}_{N-1}(p)$, $c = g(r)$로 만든 (나)의 행렬이다.

[[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (4)와 (나)에 의해 $\det A = \det B \cdot \det C = g(r) \det S$이다. 이것이 구하는 등식이다.

**2의 증명.** $m$에 대한 귀납법을 쓴다. $m = 0$이면 $f = a$이고 $n \ge 1$이며, 종결식 항목의 (2)에 의해 두 쪽이 $a^n$이다. $m = 1$이고 $n = 0$이면 $g$는 상수 다항식 $b_0$이고 왼쪽은 $b_0$, 오른쪽은 $a^0g(r_1) = b_0$이다. 그 밖의 경우, 곧 $m \ge 1$이고 $m + n \ge 2$일 때 $m - 1$에서 성립한다고 하자($m = 1$이면 $n \ge 1$이고, $m \ge 2$이면 $m - 1 \ge 1$이므로 $\mathfrak{R}_{m-1,n}$이 정해진다). $f_1 = a(X - r_1) \cdots (X - r_{m-1})$로 두면 $f = (X - r_m)f_1$이고, (1)과 귀납 가정에 의해 $\mathfrak{R}_{m,n}(f, g) = g(r_m) \cdot a^n g(r_1) \cdots g(r_{m-1})$이다.

**3의 증명.** 첫째 식은 종결식 항목의 (3)에 의해 $\mathfrak{R}_{m,n}(f, g) = (-1)^{mn}\, \mathfrak{R}_{n,m}(g, f)$이고, $\mathfrak{R}_{n,m}(g, f)$에 (2)를 쓴 것이다. 둘째 식은 (2)에서 $g(r_i) = b(r_i - s_1) \cdots (r_i - s_n)$이므로
$$
\begin{aligned}
&g(r_1) \cdots g(r_m) \\
&\quad = b^m \prod_{i \in \{1, \dots, m\}} \ \prod_{j \in \{1, \dots, n\}} (r_i - s_j)
\end{aligned}
$$
이고, 유한집합 위의 곱의 (7)을 $W$에서 첫 성분을 취하는 함수에 쓰면 오른쪽의 거듭된 곱이 $W$ 위의 곱과 같다.

**4의 증명.** (i) $a_m = \operatorname{coef}_m(f)$, $b_n = \operatorname{coef}_n(g)$, $b'_{n'} = \operatorname{coef}_{n'}(g')$이라 하자. $gg'$은 $0$이거나 차수가 $n + n'$ 이하이고 $\operatorname{coef}_{n+n'}(gg') = b_nb'_{n'}$이다. $m$에 대한 귀납법을 쓴다.

*$m = 0$일 때.* $f$는 상수 다항식 $a_0$이고 두 쪽은 $a_0^{n+n'} = a_0^na_0^{n'}$이다.

*$m \ge 1$이고 $a_m \ne 0$일 때.* $\deg f = m$이다. $\iota_D : D \to \operatorname{Frac} D$를 [[field-of-fractions|분수체]]의 (5)의 단사 준동형이라 하고, [[splitting-field|분해체]]의 (10)을 $f^{\iota_D}$에 써서 체 $E$와 단사 준동형 $\operatorname{Frac} D \to E$를 얻는다. 두 준동형의 합성 $\varphi : D \to E$는 단사이고 $\varphi(1) = 1$이며 $f^\varphi$는 $E$에서 분해된다. 분해체의 (1)의 (i)에 의해 $f^\varphi = \varphi(a_m)(X - r_1) \cdots (X - r_m)$인 $E$의 원소의 열 $r_1, \dots, r_m$이 있다. $E$에서 (2)를 쓰면
$$
\begin{aligned}
&\mathfrak{R}_{m,n+n'}(f^\varphi, g^\varphi g'^\varphi) \\
&\quad = \varphi(a_m)^{n+n'}\, u_1 \cdots u_m, \\
&u_i = g^\varphi(r_i)\, g'^\varphi(r_i)
\end{aligned}
$$
이고, 항별 곱([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (5))으로 가르면 이것은 $\mathfrak{R}_{m,n}(f^\varphi, g^\varphi)\, \mathfrak{R}_{m,n'}(f^\varphi, g'^\varphi)$이다. 종결식 항목의 (5)에 의해 두 쪽은 구하는 등식의 두 쪽을 $\varphi$로 옮긴 것이고, $\varphi$는 단사이므로 등식이 성립한다.

*$m = 1$이고 $a_1 = 0$일 때.* $f$는 상수 다항식 $a_0$이다. $0$이거나 차수가 $t$ 이하인 모든 $h \in D[X]$에서 $\mathfrak{R}_{1,t}(f, h) = (-1)^t \operatorname{coef}_t(h)\, a_0^t$이다. $t = 0$이면 종결식 항목의 (2)이고, $t \ge 1$이면 그 (6)의 (i)과 (2)이다. $h = g, g', gg'$에 쓰면 구하는 등식은
$$
\begin{aligned}
&(-1)^{n+n'} b_nb'_{n'}\, a_0^{n+n'} \\
&\quad = (-1)^n b_n a_0^n \cdot (-1)^{n'} b'_{n'} a_0^{n'}
\end{aligned}
$$
이고, 이것은 성립한다.

*$m \ge 2$이고 $a_m = 0$일 때.* $m - 1 \ge 1$이므로 $m - 1$에서의 등식을 귀납 가정으로 쓸 수 있다. 종결식 항목의 (6)의 (i)을 세 번 쓰면
$$
\begin{aligned}
&\mathfrak{R}_{m,n+n'}(f, gg') \\
&\quad = (-1)^{n+n'} b_nb'_{n'}\, \mathfrak{R}_{m-1,n+n'}(f, gg') \\
&\quad = (-1)^n b_n\, \mathfrak{R}_{m-1,n}(f, g) \\
&\qquad \cdot (-1)^{n'} b'_{n'}\, \mathfrak{R}_{m-1,n'}(f, g') \\
&\quad = \mathfrak{R}_{m,n}(f, g)\, \mathfrak{R}_{m,n'}(f, g')
\end{aligned}
$$
이다.

(ii) 종결식 항목의 (3)에 의해 $\mathfrak{R}_{m+m',n}(ff', g) = (-1)^{(m+m')n}\, \mathfrak{R}_{n,m+m'}(g, ff')$이다. (i)을 $g$와 $f$, $f'$에 쓰고 $(-1)^{(m+m')n} = (-1)^{mn}(-1)^{m'n}$을 나누어 다시 (3)을 쓰면 된다.
:::

## 예시와 반례

:::example[공통근이 있는 두 이차식]
$f = X^2 - 5X + 6 = (X - 2)(X - 3)$과 $g = X^2 - 4$의 종결식은 (2)에 의해 $\mathfrak{R}_{2,2}(f, g) = g(2)g(3) = 0 \cdot 5 = 0$입니다. $g$를 $X^2 - 5$로 바꾸면 $(-1) \cdot 4 = -4$입니다. $g$의 근 $\sqrt{5}$, $-\sqrt{5}$를 쓰지 않고 계산했습니다.
:::

:::example[근을 모르는 쪽이 있을 때]
$f$와 $g$ 가운데 한쪽만 일차식으로 분해되어도 (2)나 (3)의 첫째 식을 쓸 수 있습니다. $\mathbb{Q}[X]$에서 $f = X^3 - 3X + 1$, $g = 3X^2 - 3$이면 $g = 3(X - 1)(X + 1)$이고
$$
\begin{aligned}
&\mathfrak{R}_{3,2}(f, g) \\
&\quad = (-1)^6 \cdot 3^3 \cdot f(1)f(-1) \\
&\quad = 27 \cdot (-1) \cdot 3 = -81
\end{aligned}
$$
입니다. $f$의 근은 구하지 않았습니다.
:::

:::counterexample[근이 하나도 없는 체에서의 종결식]
$\mathbb{R}[X]$에서 $f = X^2 + 1$은 실근이 없습니다. "$g$에 $f$의 실근을 넣은 값의 곱"을 빈 곱 $1$로 읽으면 (2)와 맞지 않습니다. $g = X - c$이면 $\mathfrak{R}_{2,1}(f, g) = (-1)^2f(c) = c^2 + 1$입니다. (2)는 $f$가 $D[X]$에서 일차식의 곱일 때의 식이고, 그렇지 않으면 근이 모두 들어 있는 체로 옮겨서 써야 합니다. $\mathbb{C}$에서는 $g(i)g(-i) = (i - c)(-i - c) = c^2 + 1$입니다.
:::

## 확인 질문

:::check[$\mathfrak{R}_{m,2n}(f, g^2)$은 $\mathfrak{R}_{m,n}(f, g)$로 어떻게 쓰는가?]
제곱입니다. (4)의 (i)에서 $g' = g$, $n' = n$으로 둡니다.
:::

:::check[(2)에서 $a = 0$이어도 되는가?]
됩니다. $f = 0$이고, $n \ge 1$이면 두 쪽이 모두 $0$입니다. $n = 0$이면 $a^0 = 1$이고 $g$는 상수 다항식 $b_0$이므로 두 쪽이 모두 $b_0^m$입니다. 이때 $f = 0$이라도 종결식이 $0$이 아닐 수 있습니다.
:::
