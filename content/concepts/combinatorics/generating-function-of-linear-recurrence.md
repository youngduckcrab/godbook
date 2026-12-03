---
title: 선형 점화식의 생성함수
title_en: Generating Function of a Linear Recurrence
aliases: [점화식과 생성함수, 생성함수로 점화식 풀기, 부분분수, solving recurrences with generating functions, partial fractions]
kind: theorem
field: combinatorics
msc: ["05A15", "11B37"]
level: undergrad
summary: 단위원을 갖는 가환환 R 의 수열이 aₙ₊₂ = c₁aₙ₊₁ + c₀aₙ 을 만족하는 것은 정확히 그 생성함수 A 가 (1 − c₁X − c₀X²)A = a₀ + (a₁ − c₁a₀)X 를 만족할 때이다. 체에서 특성근 r 이 있으면 1 − c₁X − c₀X² = (1 − rX)(1 − sX) 이고, 서로 다른 두 특성근이면 계수 비교로 부분분수를 구해, 중근이면 (1 − rX)⁻² 의 계수로 일반항의 식을 다시 얻는다.
requires: [field, ring, order-properties-of-reals, ring-basic-properties, ring-examples, laws-of-exponents, polynomial-ring, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, formal-power-series, invertible-formal-power-series, generating-function, coefficients-of-powers-of-geometric-series, two-term-recurrence, fibonacci-numbers, linear-recurrence-distinct-roots, linear-recurrence-repeated-root, mathematical-induction, prime-number, well-ordering-principle, even-and-odd]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "6.1 Generating Functions, 'Differencing' 소절의 점화식 문단과 Example 6.1.4, source/sec_addtops-genfun.ptx:405–458; 'Solving Recurrence Relations with Generating Functions' 소절과 Example 6.1.6, 548–643; 6.1 Exercises 의 5번, source/exercises/addtops-genfun.ptx:130–142, 6번, 144–156, 13번, 262–293; 4.4 Exponential Sequences, 묶음 글 'Characteristic Roots', source/sec_seq-exponential.ptx:439–466, 'Characteristic Root Technique for Repeated Roots', 544–557, 4.4 Additional Exercises 의 1번, source/exercises/seq-exponential.ptx:6–27, 9번, 262–289"
    checked: original
    note: "출처는 a_n = 3a_{n−1} − 2a_{n−2}, a_0 = 1, a_1 = 3 인 수열의 생성함수 A 에서 A − 3xA + 2x²A 를 항별로 적어 (1 − 3x + 2x²)A = 1 을 얻고(Example 6.1.4, 420–458), 처음 두 항 뒤로는 계산 결과가 모두 0 이 된다고 설명한다(405–417). Example 6.1.6(560–638)은 1/(1 − 3x + 2x²) 의 분모를 (1 − x)(1 − 2x) 로 인수분해하고 1 = a(1 − 2x) + b(1 − x) 에 x = 1, x = 1/2 를 대입해 a = −1, b = 2 를 구해 a_n = 2^{n+1} − 1 을 얻는다. 이 항목의 (1)은 Example 6.1.4 의 계산을 일반 계수 c_1, c_0 과 일반 첫 두 항으로 명제로 적은 것이고, (3)은 Example 6.1.6 의 부분분수를 값의 대입 대신 상수항과 1차 계수의 비교로 구한 것이다. 출처는 중근인 경우를 이 소절에서 다루지 않는다(검색어 repeated, double root, (1-2x)^2, ^2} — 6.1 본문의 (1 − x)² 은 모두 1/(1 − x)² 의 수열 1, 2, 3, … 에 관한 것이다). 6.1 Exercises 의 5번은 a_n = 3a_{n−1} − a_{n−2}, a_0 = 1, a_1 = 5 의 생성함수 (1 + 2x)/(1 − 3x + x²) 를, 6번은 피보나치 수의 생성함수 x/(1 − x − x²) 를 구하게 한다. 예시 '피보나치 수의 생성함수'는 6번과 같은 대상이다. 확인 질문 '정수 계수에서 $(1 + X)(1 - X - X^2)^{-1}$은 어떤 수열의 생성함수인가?'는 1/(1 − x − x²) 가 1, 1, 2, 3, 5, … 를 낳는다는 것으로 다른 생성함수의 수열을 읽게 하는 13번과 같은 발상이다. 확인 질문 '$a_{n+2} = 2a_{n+1} + 3a_n$, $a_0 = a_1 = 1$인 실수의 수열의 생성함수와 일반항은?'은 5번과 같은 종류의 물음이다. (3)과 (4)의 일반항 λrⁿ + μsⁿ, a_0rⁿ + (…)nrⁿ 의 꼴은 출처 4.4절의 묶음 글 'Characteristic Roots'(439–466)와 'Characteristic Root Technique for Repeated Roots'(544–557)가 특성근으로 적는 꼴 ar_1ⁿ + br_2ⁿ, arⁿ + bnrⁿ 과 같다(출처는 생성함수를 쓰지 않는다). 예시 '실수의 서로 다른 특성근 2 와 −1'의 점화식 a_{n+2} = a_{n+1} + 2a_n 은 4.4 Additional Exercises 1번(3, 5, 11, 21, 43, 85, … — a_n = a_{n−1} + 2a_{n−2}, 특성근 2 와 −1)과 같은 점화식이다. 예시 '실수의 중근 2'의 점화식 a_{n+2} = 4a_{n+1} − 4a_n 은 4.4 Additional Exercises 9번(a_n = 4a_{n−1} − 4a_{n−2}, 처음 두 항 1, 2 와 1, 8)과 같은 점화식이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.4 Recurrence Relations, 절 머리 글과 Example 3.4.1, p.62–65; Exercises 3.4, p.65–66"
    checked: original
    note: "출처 Example 3.4.1 은 피보나치 수의 생성함수 f(x) 에서 f(x) − xf(x) − x²f(x) = x 를 얻어 f(x) = x/(1 − x − x²) 로 쓰고, x² + x − 1 의 두 근으로 부분분수(미정계수 A, B)를 구한 뒤 1/(1 − x/a) 를 미적분의 기하급수로 전개해 비네 공식을 얻는다. 이 항목은 수렴과 근의 공식을 쓰지 않고 (1)과 (3)을 형식적 멱급수의 등식으로 증명한다. 예시 '피보나치 수의 생성함수'는 Example 3.4.1 과 같은 대상이다. Exercises 3.4 의 1, 2, 4, 5, 7 번은 이계 선형 점화식의 생성함수와 일반항을 구하게 하고, 확인 질문 '$a_{n+2} = 2a_{n+1} + 3a_n$, $a_0 = a_1 = 1$인 실수의 수열의 생성함수와 일반항은?'은 그 가운데 2번(h_n = 3h_{n−1} + 4h_{n−2}, h_0 = h_1 = 1)과 같은 종류의 물음이다. Exercises 3.4 의 9번(p.65–66)은 각 쌍이 두 쌍을 낳는 토끼의 수 1, 1, 3, 5, 11, … 의 점화식을 세우고 풀게 하는데, 이 수열은 h_n = h_{n−1} + 2h_{n−2} 를 만족하므로 예시 '실수의 서로 다른 특성근 2 와 −1'과 같은 점화식이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Levin 생성함수 절의 중근·해의 개수 주장 원문 검색, 중근 계수 식과 주사위 예 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$R$이 단위원 $1$을 갖는 가환환이라 하자. 형식적 멱급수환 $R[[X]]$, 계수 $\operatorname{coef}_n$과 읽는 약속은 [[formal-power-series|형식적 멱급수환]]의 것이고, $R$의 수열과 그 생성함수는 [[generating-function|수열의 생성함수]]의 것이다. $c_1, c_0 \in R$에 대하여
$$
Q = 1 - c_1 X - c_0 X^2 \in R[[X]]
$$
로 둔다. $Q$의 상수항은 $1$이므로 $Q$는 가역이다([[invertible-formal-power-series|형식적 멱급수의 역원]]의 (1)). $R$의 수열 $a$가 $0$ 이상인 모든 정수 $n$에서 $a_{n+2} = c_1 a_{n+1} + c_0 a_n$을 만족할 때 $a$가 **이 점화식을 만족한다**고 한다. $R$이 체 $F$이면 이것은 정확히 $a \in \operatorname{Sol}_F(c_1, c_0)$인 것이다([[two-term-recurrence|두 항으로 정하는 점화식]]의 (4)).

1. (생성함수의 꼴) $R$의 수열 $a$의 생성함수를 $A$라 하자. $a$가 이 점화식을 만족하는 것은 정확히
   $$
   QA = a_0 + (a_1 - c_1 a_0) X
   $$
   일 때이고, 그때 $A = \bigl(a_0 + (a_1 - c_1 a_0) X\bigr) Q^{-1}$이다. 거꾸로 $\alpha, \beta \in R$이면 $(\alpha + \beta X) Q^{-1}$은 이 점화식을 만족하고 $a_0 = \alpha$, $a_1 = \beta + c_1 \alpha$인 수열의 생성함수이다.

아래 (2)–(4)에서 $R$은 [[field|체]] $F$이고, 특성다항식 $X^2 - c_1 X - c_0$과 특성근은 [[linear-recurrence-distinct-roots|서로 다른 특성근]]의 것이다.

2. ($Q$의 인수분해) $r$이 특성근이고 $s = c_1 - r$이면 $Q = (1 - rX)(1 - sX)$이다.
3. (서로 다른 특성근) $r \ne s$인 두 특성근 $r$, $s$가 있다고 하자. 모든 $\alpha, \beta \in F$에 대하여
   $$
   \begin{aligned}
   &(\alpha + \beta X) Q^{-1} \\
   &\quad = \lambda (1 - rX)^{-1} \\
   &\qquad + \mu (1 - sX)^{-1}
   \end{aligned}
   $$
   이고, 여기서 $\lambda = (r - s)^{-1}(\alpha r + \beta)$, $\mu = -(r - s)^{-1}(\alpha s + \beta)$이다. 따라서 이 급수의 $n$차 계수는 $\lambda r^n + \mu s^n$이다. 특히 $a \in \operatorname{Sol}_F(c_1, c_0)$이면 $0$ 이상인 모든 정수 $n$에서 $a_n = \lambda r^n + \mu s^n$이고 $\lambda = (r - s)^{-1}(a_1 - s a_0)$, $\mu = (r - s)^{-1}(r a_0 - a_1)$이다. 이것은 서로 다른 특성근의 (4)의 식과 같다.
4. (중근) 특성다항식이 $(X - r)^2$이라 하자. 그러면 $Q = (1 - rX)^2$이고, 모든 $\alpha, \beta \in F$에 대하여 $(\alpha + \beta X) Q^{-1}$의 $0$차 계수는 $\alpha$, $n \ge 1$에서의 $n$차 계수는
   $$
   (n + 1) \cdot (\alpha r^n) + n \cdot (\beta r^{n-1})
   $$
   이다(정수배는 [[ring|환]]의 것). 특히 $r \ne 0$이고 $a \in \operatorname{Sol}_F(c_1, c_0)$이면 $0$ 이상인 모든 정수 $n$에서 $a_n = a_0 r^n + (r^{-1} a_1 - a_0)(n \cdot r^n)$이다. 이것은 [[linear-recurrence-repeated-root|중근인 특성근]]의 (2)의 식과 같다.
:::

:::english
Let $R$ be a commutative ring with unity $1$. The ring of formal power series $R[[X]]$, the coefficients $\operatorname{coef}_n$ and the reading convention are as in the entry on the ring of formal power series, and sequences in $R$ and their generating functions are as in the entry on generating functions of sequences. For $c_1, c_0 \in R$ put
$$
Q = 1 - c_1 X - c_0 X^2 \in R[[X]].
$$
The constant term of $Q$ is $1$, so $Q$ is invertible ((1) of the entry on inverses of formal power series). A sequence $a$ in $R$ is said to **satisfy this recurrence** when $a_{n+2} = c_1 a_{n+1} + c_0 a_n$ for every integer $n \ge 0$. If $R$ is a field $F$, this says exactly that $a \in \operatorname{Sol}_F(c_1, c_0)$ ((4) of the entry on recurrences determined by two terms).

1. (Form of the generating function) Let $A$ be the generating function of a sequence $a$ in $R$. Then $a$ satisfies this recurrence exactly when
   $$
   QA = a_0 + (a_1 - c_1 a_0) X,
   $$
   and then $A = \bigl(a_0 + (a_1 - c_1 a_0) X\bigr) Q^{-1}$. Conversely, for $\alpha, \beta \in R$, $(\alpha + \beta X) Q^{-1}$ is the generating function of a sequence that satisfies this recurrence and has $a_0 = \alpha$, $a_1 = \beta + c_1 \alpha$.

In (2)–(4) below, $R$ is a field $F$, and the characteristic polynomial $X^2 - c_1 X - c_0$ and characteristic roots are as in the entry on distinct characteristic roots.

2. (Factoring $Q$) If $r$ is a characteristic root and $s = c_1 - r$, then $Q = (1 - rX)(1 - sX)$.
3. (Distinct characteristic roots) Suppose there are two characteristic roots $r \ne s$. For all $\alpha, \beta \in F$,
   $$
   \begin{aligned}
   &(\alpha + \beta X) Q^{-1} \\
   &\quad = \lambda (1 - rX)^{-1} \\
   &\qquad + \mu (1 - sX)^{-1},
   \end{aligned}
   $$
   where $\lambda = (r - s)^{-1}(\alpha r + \beta)$ and $\mu = -(r - s)^{-1}(\alpha s + \beta)$. Hence the coefficient of degree $n$ of this series is $\lambda r^n + \mu s^n$. In particular, if $a \in \operatorname{Sol}_F(c_1, c_0)$, then $a_n = \lambda r^n + \mu s^n$ for every integer $n \ge 0$ with $\lambda = (r - s)^{-1}(a_1 - s a_0)$ and $\mu = (r - s)^{-1}(r a_0 - a_1)$. These are the formulas of (4) of the entry on distinct characteristic roots.
4. (Repeated root) Suppose the characteristic polynomial is $(X - r)^2$. Then $Q = (1 - rX)^2$, and for all $\alpha, \beta \in F$ the coefficient of degree $0$ of $(\alpha + \beta X) Q^{-1}$ is $\alpha$, and for $n \ge 1$ its coefficient of degree $n$ is
   $$
   (n + 1) \cdot (\alpha r^n) + n \cdot (\beta r^{n-1})
   $$
   (integer multiples as in the entry on rings). In particular, if $r \ne 0$ and $a \in \operatorname{Sol}_F(c_1, c_0)$, then $a_n = a_0 r^n + (r^{-1} a_1 - a_0)(n \cdot r^n)$ for every integer $n \ge 0$. This is the formula of (2) of the entry on a repeated characteristic root.
:::

## 직관

점화식 $a_{n+2} = c_1 a_{n+1} + c_0 a_n$은 "셋째 항부터는 어느 항에서든 바로 앞의 두 항을 정해진 비율로 빼면 $0$"이라는 말입니다. 생성함수에서 $X$를 곱하면 번호가 한 칸 밀리므로, $A - c_1 XA - c_0 X^2 A$의 $n$차 계수는 $n \ge 2$에서 바로 $a_n - c_1 a_{n-1} - c_0 a_{n-2}$이고, 점화식은 이것이 모두 $0$이라고 말합니다. 남는 것은 점화식이 아무 말도 하지 않는 처음 두 계수뿐입니다. 그래서 무한히 많은 등식이 $R[[X]]$의 등식 하나 $QA = a_0 + (a_1 - c_1 a_0) X$로 줄어듭니다.

$Q$는 특성다항식의 계수를 거꾸로 늘어놓은 것입니다. 특성근 $r$, $s$가 있으면 $Q$가 $(1 - rX)(1 - sX)$로 나뉘고, $(1 - rX)^{-1}$의 계수는 $r^n$이므로 일반항이 거듭제곱의 합으로 나옵니다. 출처 Levin 은 이 단계에서 $x$에 값을 넣어 미정계수를 구하지만, 여기서는 상수항과 $1$차 계수의 두 등식을 풀면 충분합니다. 중근이면 $(1 - rX)^{-2}$가 나오고, 그 계수 $(n + 1) \cdot r^n$에서 $n \cdot r^n$ 꼴의 해가 나타납니다.

## 증명

:::idea
$QA$의 계수를 형식적 멱급수의 합과 $X$의 거듭제곱 곱하기로 계산하면 (1)이 된다. (2)는 특성근의 짝 $r + s = c_1$, $rs = -c_0$을 전개한 것이고, (3)과 (4)는 (1)의 $(\alpha + \beta X) Q^{-1}$을 아는 급수로 바꾼 것이다.
:::

:::hint
(3)에서는 $\alpha + \beta X = \lambda (1 - sX) + \mu (1 - rX)$가 되는 $\lambda$, $\mu$를 상수항과 $1$차 계수로 찾고 양변에 $Q^{-1}$을 곱한다.
:::

:::proof
**쓰는 사실.** "급수의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n), "역원의 (n)"은 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (n), "생성함수의 (n)"은 [[generating-function|수열의 생성함수]]의 (n), "곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n), "기본 성질의 (n)"은 [[ring-basic-properties|환의 기본 성질]]의 (n), "특성근의 (n)"은 [[linear-recurrence-distinct-roots|서로 다른 특성근]]의 (n)이다. 정수의 계산은 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. 급수의 (1)에 의해 $R[[X]]$는 가환환이므로 그 안의 계산에는 [[ring|환]]의 법칙을 쓴다.

**(1).** 분배법칙과 기본 성질의 (4)에 의해 $QA = A - c_1(XA) - c_0(X^2 A)$이다. 급수의 (2)와 (4)에 의해 이 급수의 $0$차 계수는 $a_0 - c_1 0 - c_0 0 = a_0$, $1$차 계수는 $a_1 - c_1 a_0 - c_0 0 = a_1 - c_1 a_0$이고, $n \ge 2$이면 $n$차 계수는 $a_n - c_1 a_{n-1} - c_0 a_{n-2}$이다(기본 성질의 (1)). 한편 $P = a_0 + (a_1 - c_1 a_0) X$는 [[polynomial-ring|다항식환]]의 (5)의 (i)과 급수의 (3)의 (i)에 의해 $0$차 계수가 $a_0$, $1$차 계수가 $a_1 - c_1 a_0$이고 $n \ge 2$에서의 계수가 $0$인 급수이다. 두 급수가 같은 것은 모든 계수가 같을 때이므로, $QA = P$인 것은 정확히 $n \ge 2$인 모든 $n$에서 $a_n - c_1 a_{n-1} - c_0 a_{n-2} = 0$, 곧 $a_n = c_1 a_{n-1} + c_0 a_{n-2}$일 때이다. $n = m + 2$로 두면((Z7)) 이것은 $0$ 이상인 모든 $m$에서 $a_{m+2} = c_1 a_{m+1} + c_0 a_m$이라는 것과 같다. 그때 양변에 $Q^{-1}$을 곱하면 $A = PQ^{-1}$이다.

거꾸로 $\alpha, \beta \in R$이고 $A = (\alpha + \beta X) Q^{-1}$이라 하자. 생성함수의 (1)에 의해 $A$는 $n$에서의 값이 $\operatorname{coef}_n(A)$인 수열 $a$의 생성함수이고, $QA = \alpha + \beta X$이다. 위의 계산에서 $QA$의 $0$차, $1$차 계수는 $a_0$, $a_1 - c_1 a_0$이므로 $a_0 = \alpha$이고 $a_1 - c_1 a_0 = \beta$, 곧 $a_1 = \beta + c_1 \alpha$이다. 따라서 $QA = a_0 + (a_1 - c_1 a_0) X$이고, 앞 문단에 의해 $a$는 이 점화식을 만족한다.

**(2).** 특성근의 (3)에 의해 $r + s = c_1$이고 $rs = -c_0$이다. 분배법칙과 급수의 (1)(가환)에 의해
$$
\begin{aligned}
&(1 - rX)(1 - sX) \\
&\quad = 1 - (r + s) X + (rs) X^2 \\
&\quad = 1 - c_1 X - c_0 X^2 = Q
\end{aligned}
$$
이다(곱의 (6)의 (i), (ii)로 $X X = X^2$, 기본 성질의 (3)으로 $(-r)(-s) = rs$, 기본 성질의 (2)로 $rs X^2 = -c_0 X^2$).

**(3).** $r - s \ne 0$이므로 $(r - s)^{-1}$이 있다. $\lambda$, $\mu$를 진술대로 두면
$$
\begin{aligned}
&\lambda + \mu \\
&\quad = (r - s)^{-1}(\alpha r + \beta - \alpha s - \beta) \\
&\quad = (r - s)^{-1} \alpha (r - s) = \alpha
\end{aligned}
$$
이다. 또 $(\alpha r + \beta) s - (\alpha s + \beta) r = \beta s - \beta r$이므로
$$
\begin{aligned}
&-(\lambda s + \mu r) \\
&\quad = -(r - s)^{-1}(\beta s - \beta r) \\
&\quad = (r - s)^{-1} \beta (r - s) = \beta
\end{aligned}
$$
이다. 따라서 급수의 (2), (4)에 의해 계수를 비교하면 $\lambda(1 - sX) + \mu(1 - rX) = (\lambda + \mu) - (\lambda s + \mu r) X = \alpha + \beta X$이다. (2)와 가환성에 의해 $Q \cdot (1 - rX)^{-1}(1 - sX)^{-1} = 1$이므로 $Q^{-1} = (1 - rX)^{-1}(1 - sX)^{-1}$이다. 따라서 $(1 - sX) Q^{-1} = (1 - rX)^{-1}$이고 $(1 - rX) Q^{-1} = (1 - sX)^{-1}$이므로
$$
\begin{aligned}
&(\alpha + \beta X) Q^{-1} \\
&\quad = \lambda (1 - sX) Q^{-1} \\
&\qquad + \mu (1 - rX) Q^{-1} \\
&\quad = \lambda (1 - rX)^{-1} \\
&\qquad + \mu (1 - sX)^{-1}
\end{aligned}
$$
이다. 역원의 (3)의 (i)과 급수의 (2), (4)에 의해 그 $n$차 계수는 $\lambda r^n + \mu s^n$이다.

$a \in \operatorname{Sol}_F(c_1, c_0)$이면 (1)에 의해 $A = (\alpha + \beta X) Q^{-1}$이고 $\alpha = a_0$, $\beta = a_1 - c_1 a_0 = a_1 - r a_0 - s a_0$이다(특성근의 (3)의 $c_1 = r + s$). 그러면 $\alpha r + \beta = a_1 - s a_0$, $\alpha s + \beta = a_1 - r a_0$이므로 $\lambda = (r - s)^{-1}(a_1 - s a_0)$, $\mu = (r - s)^{-1}(r a_0 - a_1)$이고, 생성함수의 (1)에 의해 $a_n = \operatorname{coef}_n(A) = \lambda r^n + \mu s^n$이다.

**(4).** [[linear-recurrence-repeated-root|중근인 특성근]]의 (1)에 의해 $c_1 = 2 \cdot r$, $c_0 = -r^2$이고 $r$은 특성근이다. $s = c_1 - r = 2 \cdot r - 1 \cdot r = r$이므로([[laws-of-exponents|지수법칙]]의 (6)) (2)와 곱의 (6)에 의해 $Q = (1 - rX)(1 - rX) = (1 - rX)^2$이다. 따라서 [[coefficients-of-powers-of-geometric-series|(1 − cX)⁻ᵏ 의 계수]]의 진술에 의해 $Q^{-1} = (1 - rX)^{-2}$이고, 같은 항목의 (1)에 의해 $G = Q^{-1}$의 $m$차 계수는 $(m + 1) \cdot r^m$이다.

분배법칙에 의해 $(\alpha + \beta X) Q^{-1} = \alpha G + \beta (XG)$이다. 급수의 (4)와 기본 성질의 (5)에 의해 $\operatorname{coef}_n(\alpha G) = \alpha\bigl((n + 1) \cdot r^n\bigr) = (n + 1) \cdot (\alpha r^n)$이다. 급수의 (4)에 의해 $XG$의 $0$차 계수는 $0$이고, $n \ge 1$이면 $n$차 계수는 $\operatorname{coef}_{n-1}(G) = ((n - 1) + 1) \cdot r^{n-1} = n \cdot r^{n-1}$이므로 $\operatorname{coef}_n(\beta(XG)) = n \cdot (\beta r^{n-1})$이다. $n = 0$이면 $0$차 계수는 $1 \cdot (\alpha r^0) = \alpha$이다(곱의 (6)의 (i)). 이것으로 첫 주장이 나온다.

이제 $r \ne 0$이고 $a \in \operatorname{Sol}_F(c_1, c_0)$이라 하자. (1)에 의해 $a_n$은 $\alpha = a_0$, $\beta = a_1 - c_1 a_0$일 때의 위 계수이다. 정수 $m$마다 $\bar m = m \cdot 1 \in F$로 쓰면 기본 성질의 (6)에 의해 $m \cdot x = \bar m x$이고, 지수법칙의 (6)에 의해 $\overline{n + 1} = \bar n + 1$, $\bar 2 = 1 + 1$이며 $c_1 = \bar 2 r$이다. $n \ge 1$이면 곱의 (6)의 (i)에 의해 $r^n = r^{n-1} r$이므로 $r^{n-1} = r^{-1} r^n$이다. 따라서 $n \ge 1$이면
$$
\begin{aligned}
a_n &= (\bar n + 1) a_0 r^n \\
&\qquad + \bar n (a_1 - \bar 2 r a_0) r^{-1} r^n \\
&= (\bar n + 1 - \bar 2 \bar n) a_0 r^n + \bar n r^{-1} a_1 r^n \\
&= a_0 r^n + (r^{-1} a_1 - a_0)(\bar n r^n)
\end{aligned}
$$
이고($\bar n + 1 - (1 + 1)\bar n = 1 - \bar n$), $\bar n r^n = n \cdot r^n$이다. $n = 0$이면 $a_0 = a_0 r^0$이고 $0 \cdot r^0 = 0$이므로 같은 식이 성립한다.
:::

## 예시와 반례

:::example[피보나치 수의 생성함수]
[[fibonacci-numbers|피보나치 수]] $F_n$은 정수의 수열로서 $F_0 = 0$, $F_1 = 1$이고 $F_{n+2} = F_{n+1} + F_n$을 만족합니다. $R = \mathbb{Z}$, $c_1 = c_0 = 1$에 (1)을 쓰면 $a_1 - c_1 a_0 = 1 - 0 = 1$이므로
$$
\sum_{n \ge 0} F_n X^n = X(1 - X - X^2)^{-1}
$$
입니다. (2)–(4)는 체에서의 진술이므로 체가 아닌 $\mathbb{Z}$에서는 쓰지 않습니다.
:::

:::example[실수의 서로 다른 특성근 2 와 −1]
$\mathbb{R}$은 체이므로([[field|체]]의 (4)) (2)–(4)를 쓸 수 있습니다. 실수의 수열이 $a_{n+2} = a_{n+1} + 2a_n$, $a_0 = 0$, $a_1 = 3$을 만족한다고 합시다. $2^2 - 2 - 2 = 0$이고 $(-1)^2 + 1 - 2 = 0$이므로 $r = 2$, $s = 1 - 2 = -1$은 서로 다른 특성근이고, (2)에 의해 $Q = 1 - X - 2X^2 = (1 - 2X)(1 + X)$입니다. (1)에 의해 $\alpha = 0$, $\beta = 3 - 1 \cdot 0 = 3$이고, (3)에 의해 $\lambda = 3^{-1} \cdot 3 = 1$, $\mu = -3^{-1} \cdot 3 = -1$이므로
$$
\begin{aligned}
A &= 3X(1 - 2X)^{-1}(1 + X)^{-1} \\
&= (1 - 2X)^{-1} - (1 + X)^{-1}
\end{aligned}
$$
이고 $a_n = 2^n - (-1)^n$입니다. 처음 몇 항은 $0, 3, 3, 9, 15, 33$이고, 점화식으로 계산한 $a_4 = 9 + 2 \cdot 3 = 15$, $a_5 = 15 + 2 \cdot 9 = 33$과 맞습니다. 부분분수는 $(1 + X) - (1 - 2X) = 3X$로 바로 확인됩니다.
:::

:::example[실수의 중근 2]
실수의 수열이 $a_{n+2} = 4a_{n+1} - 4a_n$, $a_0 = 1$, $a_1 = 4$를 만족한다고 합시다. 특성다항식은 $X^2 - 4X + 4 = (X - 2)^2$이므로 (4)에 의해 $Q = (1 - 2X)^2$이고, $\beta = 4 - 4 \cdot 1 = 0$이므로 $A = (1 - 2X)^{-2}$입니다. [[coefficients-of-powers-of-geometric-series|(1 − cX)⁻ᵏ 의 계수]]의 (1), (3)에 의해 $a_n = (n + 1)2^n$이고, 처음 몇 항은 $1, 4, 12, 32$입니다. (4)의 마지막 식으로도 $a_n = 2^n + (2^{-1} \cdot 4 - 1) n 2^n = (n + 1) 2^n$입니다.
:::

:::counterexample[실수에서 (1 − rX)(1 − sX) 로 나뉘지 않는 Q]
$c_1 = 0$, $c_0 = -1$인 점화식 $a_{n+2} = -a_n$에서 $Q = 1 + X^2$입니다. 실수 $r$, $s$에 대하여 $(1 - rX)(1 - sX) = 1 - (r + s)X + rsX^2$이므로 이것이 $1 + X^2$이면 계수를 비교해 $r + s = 0$, $rs = 1$이고, $s = -r$에서 $rr = -1$이 됩니다. $r = 0$이면 $rr = 0 \ne -1$이고, $r \ne 0$이면 [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (i)에 의해 $0 < rr$인데 같은 항목의 (5)의 (ii)와 (1)의 (ii)에 의해 $-1 < 0$이므로, 이런 실수 $r$은 없습니다. 그래도 (1)은 특성근 없이 성립합니다. $a_0 = 1$, $a_1 = 0$이면 $A = (1 + X^2)^{-1}$이고, 점화식에서 계수는 $1, 0, -1, 0, 1, 0, -1, \dots$입니다. 특성근 $t$는 $tt + 1 = 0$을 만족해야 하므로 같은 까닭으로 실수의 특성근도 없고, 특성근을 가정하는 (2)–(4)는 이 점화식에 쓸 수 없습니다.
:::

## 확인 질문

:::check[$a_{n+2} = 2a_{n+1} + 3a_n$, $a_0 = a_1 = 1$인 실수의 수열의 생성함수와 일반항은?]
(1)에 의해 $A = (1 - X)(1 - 2X - 3X^2)^{-1}$입니다. $3^2 - 6 - 3 = 0$이므로 $r = 3$, $s = 2 - 3 = -1$이 특성근이고, (3)에서 $\alpha = 1$, $\beta = 1 - 2 = -1$이므로 $\lambda = 4^{-1}(3 - 1) = \frac{1}{2}$, $\mu = -4^{-1}(-1 - 1) = \frac{1}{2}$입니다. 따라서 $a_n = \frac{1}{2}\bigl(3^n + (-1)^n\bigr)$이고, 처음 몇 항 $1, 1, 5, 13$은 점화식의 $a_2 = 2 + 3 = 5$, $a_3 = 10 + 3 = 13$과 맞습니다.
:::

:::check[정수 계수에서 $(1 + X)(1 - X - X^2)^{-1}$은 어떤 수열의 생성함수인가?]
(1)의 마지막 문장을 $\alpha = \beta = 1$, $c_1 = c_0 = 1$에 쓰면, 이 급수는 $b_{n+2} = b_{n+1} + b_n$을 만족하고 $b_0 = 1$, $b_1 = 1 + 1 = 2$인 수열 $b$의 생성함수입니다. 곧 $1, 2, 3, 5, 8, 13, \dots$입니다. 수열 $F_{n+2}$도 같은 점화식을 만족하고 처음 두 값이 $F_2 = 1$, $F_3 = 2$이므로, "$b_n = F_{n+2}$이고 $b_{n+1} = F_{n+3}$"에 대한 [[mathematical-induction|수학적 귀납법]]으로 모든 $n$에서 $b_n = F_{n+2}$입니다.
:::
