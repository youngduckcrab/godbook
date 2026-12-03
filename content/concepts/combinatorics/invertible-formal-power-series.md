---
title: 형식적 멱급수의 역원
title_en: Invertible Formal Power Series
aliases: [형식적 멱급수의 가역원, 1 − X 의 역원, 기하급수의 생성함수, inverse of a formal power series, units of a formal power series ring]
kind: theorem
field: combinatorics
msc: ["13F25"]
level: undergrad
summary: 단위원을 갖는 가환환 R 위의 형식적 멱급수가 R[[X]] 에서 가역인 것은 정확히 상수항이 R 에서 가역일 때이고, 역원의 계수는 점화식으로 차례로 정해진다. 특히 c ∈ R 에 대하여 1 − cX 의 역원은 계수가 cⁿ 인 급수이고, 1 − X² 의 역원은 짝수 차 계수만 1 인 급수이다.
requires: [formal-power-series, polynomial-ring, field, ring, ring-basic-properties, recursion-theorem, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, real-number-arithmetic, ring-examples]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "6.1 Generating Functions, 'Building Generating Functions' 소절, source/sec_addtops-genfun.ptx:111–278 가운데 120–160 ('1,1,1,…' 묶음 글 154–160)과 162–220; 6.1 Exercises 의 2번, source/exercises/addtops-genfun.ptx:49–83, 14번, 295–302; Example 6.1.5, source/sec_addtops-genfun.ptx:484–511; Example 6.1.6, 560–638 가운데 622–624"
    checked: original
    note: "출처는 1 + x + x² + ⋯ 에 '곱하고 옮겨서 빼는' 계산으로 (1 − x)S = 1 을 얻어 1, 1, 1, … 의 생성함수를 1/(1 − x) 라 하고('1,1,1,…' 묶음 글), x 를 −x, 3x, x² 로 바꾸어 1/(1 + x), 1/(1 − 3x), 1/(1 − x²) 이 1, −1, 1, …, 1, 3, 9, …, 1, 0, 1, 0, … 을 만든다고 적는다(162–220). 출처에서 1/(1 − x) 는 실함수이고, 이 사이트는 이것을 R[[X]] 에서 1 − X 의 역원이라는 정리로 바꾸었다. (3)의 (i)–(iii)은 출처의 이 세 예의 일반형이다. 출처는 x 에 다른 식을 넣는 치환을 쓰지만, 이 사이트는 (3)을 계수의 계산으로 직접 증명한다. 상수항이 가역이면 가역이라는 (1)과 역원의 계수의 점화식 (2)는 출처에 없다(검색어 invertible, inverse, reciprocal, multiplicative, divid — 6.1 본문과 연습문제 전체. 'dividing by 1/(1 − x)' 는 542–544 에서 부분합과 차를 말하는 문장이다). 출처 6.1 Exercises 의 2번은 1/(1 − 4x), x/(1 + x) 등이 만드는 수열을 묻고, 14번은 1, −2, 4, −8, … 의 생성함수를 묻는다. 예시 '1 − 2X 의 역원'은 그 14번과 같은 발상이고(공비의 부호가 다르다), 그 급수 1, 2, 4, 8, … 은 Example 6.1.5 가 1/(1 − 2x) 를 1, 2, 4, 8, 16, … 의 생성함수라고 적는 것(504–508)과 같은 대상이고, Example 6.1.6 이 2/(1 − 2x) 를 2, 4, 8, 16, … 으로 펼치는 것(622–624)은 그 2배이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(출처에 형식적 멱급수와 역원이 없다는 메모를 원본 검색으로 대조). 자기 검토에서 근거 없는 직관 문장 1건, 용어 1건, 같은 글자의 두 뜻 1건을 고쳤다."
added: 2026-12-02
---

:::statement
$R$이 단위원 $1$을 갖는 가환환이라 하자. 형식적 멱급수환 $R[[X]]$, 계수 $\operatorname{coef}_n$, 기호 $\sum_{n \ge 0} a_n X^n$, 읽는 약속은 [[formal-power-series|형식적 멱급수환]]의 것이고, 가역원과 역원 $u^{-1}$은 [[field|체]]의 진술에서 정한 것(단위원을 갖는 환의 가역원)이다. 합의 기호와 거듭제곱 $c^n$($c^0 = 1$)은 [[finite-sums-in-a-ring|환의 유한 합]]과 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. $f \in R[[X]]$이고 $a_n = \operatorname{coef}_n(f)$라 하자.

1. (가역의 판정) $f$가 $R[[X]]$의 가역원인 것은 정확히 상수항 $a_0$이 $R$의 가역원일 때이다. 특히 $R$이 체이면 $f$가 가역인 것은 정확히 $a_0 \ne 0$일 때이다.
2. (역원의 계수) $g \in R[[X]]$이고 $b_n = \operatorname{coef}_n(g)$라 하자. $fg = 1$인 것은 정확히
   $$
   \begin{aligned}
   &a_0 b_0 = 1 \quad \text{이고} \\
   &\sum_{k=0}^{n} a_k b_{n-k} = 0 \quad (n \ge 1)
   \end{aligned}
   $$
   일 때이다. $a_0$이 가역이면 이런 $g$는 하나뿐이고(곧 $g = f^{-1}$), 그 계수는 $b_0 = a_0^{-1}$이며 $n \ge 1$에서
   $$
   b_n = -a_0^{-1} \sum_{k=1}^{n} a_k b_{n-k}
   $$
   이다. 따라서 $f^{-1}$의 $n$차 계수는 $f$의 $0$차부터 $n$차까지의 계수로 정해진다.
3. (기하급수 꼴의 역원)
   - (i) $c \in R$이면 $1 - cX$는 가역이고 $(1 - cX)^{-1} = \sum_{n \ge 0} c^n X^n$이다.
   - (ii) 특히 $(1 - X)^{-1} = \sum_{n \ge 0} X^n$(모든 계수가 $1$)이고, $(1 + X)^{-1} = \sum_{n \ge 0} (-1)^n X^n$이다.
   - (iii) $1 - X^2$는 가역이고, $(1 - X^2)^{-1}$은 $n$이 짝수이면 $n$차 계수가 $1$, $n$이 홀수이면 $0$인 형식적 멱급수이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$. The ring of formal power series $R[[X]]$, coefficients $\operatorname{coef}_n$, the symbol $\sum_{n \ge 0} a_n X^n$ and the reading convention are as in the entry on the ring of formal power series, and units and inverses $u^{-1}$ are as defined in the statement of the entry on fields (units of a ring with unity). The summation symbol and powers $c^n$ ($c^0 = 1$) are as in the entries on finite sums in a ring and on finite products and powers in a commutative ring. Let $f \in R[[X]]$ and $a_n = \operatorname{coef}_n(f)$.

1. (Criterion for invertibility) $f$ is a unit of $R[[X]]$ exactly when its constant term $a_0$ is a unit of $R$. In particular, if $R$ is a field, $f$ is invertible exactly when $a_0 \ne 0$.
2. (Coefficients of the inverse) Let $g \in R[[X]]$ and $b_n = \operatorname{coef}_n(g)$. Then $fg = 1$ exactly when
   $$
   \begin{aligned}
   &a_0 b_0 = 1 \quad \text{and} \\
   &\sum_{k=0}^{n} a_k b_{n-k} = 0 \quad (n \ge 1).
   \end{aligned}
   $$
   If $a_0$ is a unit, there is only one such $g$ (namely $g = f^{-1}$), and its coefficients are $b_0 = a_0^{-1}$ and, for $n \ge 1$,
   $$
   b_n = -a_0^{-1} \sum_{k=1}^{n} a_k b_{n-k}.
   $$
   Hence the coefficient of degree $n$ of $f^{-1}$ is determined by the coefficients of $f$ of degrees $0$ through $n$.
3. (Inverses of geometric type)
   - (i) If $c \in R$, then $1 - cX$ is invertible and $(1 - cX)^{-1} = \sum_{n \ge 0} c^n X^n$.
   - (ii) In particular $(1 - X)^{-1} = \sum_{n \ge 0} X^n$ (all coefficients $1$), and $(1 + X)^{-1} = \sum_{n \ge 0} (-1)^n X^n$.
   - (iii) $1 - X^2$ is invertible, and $(1 - X^2)^{-1}$ is the formal power series whose coefficient of degree $n$ is $1$ if $n$ is even and $0$ if $n$ is odd.
:::

## 직관

$1 \div (1 - X)$를 다항식의 나눗셈처럼 계산하면 몫이 $1 + X + X^2 + \cdots$로 끝없이 이어집니다. 다항식환에서는 이 나눗셈이 끝나지 않으므로 $1 - X$는 가역이 아니지만, 끝없는 계수를 허락하는 형식적 멱급수환에서는 이 몫이 하나의 원소이고 실제로 $1 - X$의 역원입니다.

역원을 구하는 것은 $fg = 1$을 계수마다 푸는 일입니다. $0$차 계수는 $a_0 b_0 = 1$이므로 $b_0 = a_0^{-1}$이고, $n$차 계수의 방정식 $a_0 b_n + a_1 b_{n-1} + \cdots + a_n b_0 = 0$에서 $b_n$을 뺀 나머지는 이미 구한 $b_0, \dots, b_{n-1}$로 계산되므로, $a_0$으로 나눌 수만 있으면 $b_n$이 정해집니다. 그래서 상수항 $a_0$의 가역성 하나가 모든 것을 정합니다. 비유하자면 탑을 한 층씩 쌓는 것이고, 맨 아래층을 놓을 수 있는가가 $a_0$의 역원이 있는가입니다.

이 계산에는 수렴이 없습니다. $(1 - X)^{-1} = \sum_{n \ge 0} X^n$은 실수 $x$에서 $\frac{1}{1 - x}$가 $|x| < 1$에서만 그 급수의 합이라는 사실과 달리, 아무 조건 없이 $R[[X]]$에서 성립하는 등식입니다.

## 증명

:::idea
$fg = 1$을 계수마다 적으면 (2)의 방정식들이다. $a_0$이 가역이면 이 방정식을 $b_n$에 대해 차례로 풀 수 있는데, $b_n$이 앞의 모든 $b_k$에 기대므로, 처음 몇 개의 계수를 담은 다항식을 한 단계씩 늘려 가는 재귀로 정한다.
:::

:::hint
$m$에서의 값이 $P_m = \sum_{j=0}^{m-1} b_j X^j$인 함수를, $P_m$을 한 단계씩 늘려 가는 재귀로 정하고, $P_m$의 $j$차 계수($j < m$)가 $m$을 늘려도 바뀌지 않음을 보여라.
:::

:::hint
(3)은 역원 후보를 직접 곱해 계수가 $1, 0, 0, \dots$임을 확인하면 된다.
:::

:::proof
**쓰는 사실.** "급수의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n), "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n), "곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n), "기본 성질의 (n)"은 [[ring-basic-properties|환의 기본 성질]]의 (n)이다. 정수의 순서는 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7)을 쓴다. 급수의 (1)에 의해 $R[[X]]$의 단위원 $1$은 상수항이 $1$이고 나머지 계수가 $0$인 급수이다.

**(2)의 앞부분.** 급수의 정의에 의해 $\operatorname{coef}_n(fg) = \sum_{k=0}^{n} a_k b_{n-k}$이고 합의 (1)에 의해 $n = 0$이면 이것은 $a_0 b_0$이다. 함수의 같음에 의해 $fg = 1$인 것은 정확히 $a_0 b_0 = 1$이고 $n \ge 1$에서 $\sum_{k=0}^{n} a_k b_{n-k} = 0$일 때이다.

$n \ge 1$이면 합의 (2)에 의해 $\sum_{k=0}^{n} a_k b_{n-k} = a_0 b_n + \sum_{k=1}^{n} a_k b_{n-k}$이다. $a_0$이 가역이고 $fg = 1$이면 $b_0 = a_0^{-1}$이고([[field|체]]의 진술: 역원은 하나뿐이다, $R$은 가환이다), $n \ge 1$에서 $a_0 b_n = -\sum_{k=1}^{n} a_k b_{n-k}$이므로 양변에 $a_0^{-1}$을 곱하면 진술의 식이 나온다. $fg = 1$인 $g$가 하나뿐이라는 것은 아래 (2)의 뒷부분에서 보인다.

**(1).** $f$가 가역이면 $fg = 1$인 $g$가 있고, (2)의 앞부분에 의해 $a_0 b_0 = 1$이다. $R$이 가환이므로 $b_0 a_0 = 1$이고 $a_0$은 가역이다.

거꾸로 $a_0$이 가역이라 하자. $(2)$의 식을 만족하는 $g$를 만든다. $m \in \mathbb{N}$과 $Q \in R[[X]]$에 대하여
$$
\begin{aligned}
&d(m, Q) \\
&\quad = -a_0^{-1} \sum_{k=1}^{m} a_k \operatorname{coef}_{m-k}(Q)
\end{aligned}
$$
로 두고($1 \le k \le m$이면 $m - k$는 $0$ 이상인 정수이다, (Z7)), $(m, Q)$에서의 값이 $Q + d(m, Q)X^m$인 함수 $\mathbb{N} \times R[[X]] \to R[[X]]$를 생각한다(재귀 정리의 (1)). [[recursion-theorem|재귀 정리]]에 의해
$$
\begin{gathered}
P_1 = a_0^{-1}, \\
P_{m+1} = P_m + d(m, P_m)X^m
\end{gathered}
$$
($m \in \mathbb{N}$)인 함수 $P : \mathbb{N} \to R[[X]]$가 정확히 하나 있다($m$에서의 값을 $P_m$으로 쓴다). 급수의 (2)와 (4)에 의해 $j \ne m$이면 $\operatorname{coef}_j(d(m, P_m)X^m) = d(m, P_m) \operatorname{coef}_j(X^m) = 0$이고 $j = m$이면 $d(m, P_m)$이다(다항식환의 (4)의 (iii), [[polynomial-ring|다항식환]]). 따라서 $j \ne m$이면 $\operatorname{coef}_j(P_{m+1}) = \operatorname{coef}_j(P_m)$이고, $\operatorname{coef}_m(P_{m+1}) = \operatorname{coef}_m(P_m) + d(m, P_m)$이다.

*주장 1: $m \in \mathbb{N}$이고 $j \ge m$이면 $\operatorname{coef}_j(P_m) = 0$이다.* $m = 1$: $P_1$은 상수이므로 $j \ge 1$에서 계수가 $0$이다. $m$에서 성립하면, $j \ge m + 1$이면 $j \ne m$이고 $j \ge m$이므로 $\operatorname{coef}_j(P_{m+1}) = \operatorname{coef}_j(P_m) = 0$이다((Z1), (Z7)).

*주장 2: $0 \le j < m \le m'$이면 $\operatorname{coef}_j(P_{m'}) = \operatorname{coef}_j(P_m)$이다.* $m'$에 대한 귀납법(시작점 $m$): $m' = m$이면 자명하고, $m'$에서 성립하면 $j < m \le m'$에서 $j \ne m'$이므로 $\operatorname{coef}_j(P_{m'+1}) = \operatorname{coef}_j(P_{m'})$이다.

$b_n = \operatorname{coef}_n(P_{n+1})$($n \ge 0$)으로 두고, 계수가 $b_n$인 급수를 $g$라 하자(급수의 (5)의 (i)). $b_0 = \operatorname{coef}_0(P_1) = a_0^{-1}$이다. $n \ge 1$이면 주장 1에 의해 $\operatorname{coef}_n(P_n) = 0$이므로 $b_n = d(n, P_n)$이고, $1 \le k \le n$에서 $n - k < n$이므로 주장 2에 의해 $\operatorname{coef}_{n-k}(P_n) = \operatorname{coef}_{n-k}(P_{n-k+1}) = b_{n-k}$이다. 합의 (3)에 의해
$$
b_n = -a_0^{-1} \sum_{k=1}^{n} a_k b_{n-k}
$$
이다. 따라서 $a_0 b_0 = a_0 a_0^{-1} = 1$이고, $n \ge 1$에서 $a_0 b_n + \sum_{k=1}^{n} a_k b_{n-k} = 0$이므로(기본 성질의 (2)와 $a_0 a_0^{-1} = 1$) (2)의 앞부분에 의해 $fg = 1$이다. $R[[X]]$는 가환이므로 $gf = 1$이고, $f$는 가역이며 $f^{-1} = g$이다.

$R$이 체이면 [[field|체]]의 정의와 (1)(0은 가역원이 아니다)에 의해 $R$의 가역원은 정확히 $0$이 아닌 원소이다.

**(2)의 뒷부분.** $a_0$이 가역이면 (1)에 의해 $f^{-1}$이 있고, $fg = 1$이면 $g = g(ff^{-1}) = (gf)f^{-1} = f^{-1}$이다. 계수의 식은 앞부분에서 보였다.

**(3).** (i) $f = 1 - cX$이면 급수의 (2), (4)에 의해 $a_0 = 1$, $a_1 = -c$, $n \ge 2$에서 $a_n = 0$이다. $g = \sum_{n \ge 0} c^n X^n$이면 $\operatorname{coef}_0(fg) = 1 \cdot c^0 = 1$이고, $n \ge 1$이면 $k \ge 2$인 항은 $0$이므로 합의 (2)와 (6)의 (iv)에 의해
$$
\begin{aligned}
\operatorname{coef}_n(fg) &= 1 \cdot c^n + (-c) c^{n-1} \\
&= c^n - c^n = 0
\end{aligned}
$$
이다(곱의 (6)의 (i), 기본 성질의 (2)). 따라서 $fg = 1$이고, 가환이므로 $1 - cX$는 가역이며 $(1 - cX)^{-1} = g$이다.

(ii) (i)을 $c = 1$과 $c = -1$에 쓴다. $1^n = 1$이고(곱의 (6)의 (v)), $1 - (-1)X = 1 + X$이다(기본 성질의 (6)).

(iii) $f = 1 - X^2$이면 $a_0 = 1$, $a_2 = -1$이고 나머지 계수는 $0$이다(급수의 (4)). $g$를 짝수 차 계수가 $1$, 홀수 차 계수가 $0$인 급수라 하자. 모든 정수는 짝수이거나 홀수이고 둘 다는 아니므로([[even-and-odd|짝수와 홀수]]) $g$는 하나로 정해진다. $\operatorname{coef}_0(fg) = 1$이고 $\operatorname{coef}_1(fg) = a_0 b_1 + a_1 b_0 = 0$이다($1$은 홀수). $n \ge 2$이면 $k \ne 0, 2$인 항이 $0$이므로 $\operatorname{coef}_n(fg) = b_n - b_{n-2}$이고, $n$과 $n - 2$는 둘 다 짝수이거나 둘 다 홀수이므로($n = (n - 2) + 2$) $b_n = b_{n-2}$, 곧 이 계수는 $0$이다. 따라서 $fg = 1$이다.
:::

## 예시와 반례

:::example[1 − 2X 의 역원]
$\mathbb{Z}[[X]]$에서 (3)의 (i)에 의해 $(1 - 2X)^{-1} = \sum_{n \ge 0} 2^n X^n$, 곧 계수가 $1, 2, 4, 8, \dots$인 급수입니다. (2)의 점화식으로도 $b_0 = 1$, $b_1 = -1 \cdot (-2) \cdot 1 = 2$, $b_2 = -((-2) \cdot 2 + 0 \cdot 1) = 4$로 같습니다. 상수항 $1$은 $\mathbb{Z}$의 가역원이므로 (1)과 맞습니다.
:::

:::example[상수항이 2 인 급수의 역원]
$\mathbb{R}[[X]]$에서 $f = 2 - X$의 상수항 $2$는 $0$이 아니므로 $f$는 가역입니다. (2)에 의해 $b_0 = 2^{-1}$이고 $n \ge 1$에서 $b_n = -2^{-1}(-1) b_{n-1} = 2^{-1} b_{n-1}$이므로 $b_n = (2^{-1})^{n+1}$, 곧 계수는 $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \dots$입니다. 이것은 $2 - X = 2(1 - 2^{-1}X)$와 (3)의 (i)로 얻는 $2^{-1}\sum_{n \ge 0} (2^{-1})^n X^n$과 같습니다.
:::

:::counterexample[상수항이 2 인 정수 계수 급수]
$\mathbb{Z}[[X]]$에서 $2 - X$는 가역이 아닙니다. 상수항 $2$가 $\mathbb{Z}$의 가역원이 아니기 때문입니다([[field|체]]의 (2)의 (i)에 의해 $\mathbb{Z}$의 가역원은 $1$, $-1$뿐). 바로 위 예시의 역원은 계수가 $\frac{1}{2}, \frac{1}{4}, \dots$로 정수가 아닙니다. 같은 다항식이라도 계수의 환에 따라 가역성이 달라집니다.
:::

## 확인 질문

:::check[$\mathbb{Z}[[X]]$에서 $1 + X + X^2$의 역원의 처음 네 계수는?]
상수항이 $1$이므로 가역이고, (2)에 의해 $b_0 = 1$, $b_1 = -(1 \cdot 1) = -1$, $b_2 = -(1 \cdot (-1) + 1 \cdot 1) = 0$, $b_3 = -(1 \cdot 0 + 1 \cdot (-1) + 0 \cdot 1) = 1$입니다. 곧 $1, -1, 0, 1, \dots$입니다.
:::

:::check[다항식 $1 - X$는 $R[X]$에서도 가역인가?]
아닙니다. $R[X]$에서의 역원이 있다면 그것은 $R[[X]]$에서의 역원이기도 하므로([[formal-power-series|형식적 멱급수환]]의 (3)의 (ii)) (2)의 유일성에 의해 $\sum_{n \ge 0} X^n$이어야 하는데, 이것은 모든 계수가 $1 \ne 0$이어서 다항식이 아닙니다(같은 항목의 (3)의 (i)).
:::
