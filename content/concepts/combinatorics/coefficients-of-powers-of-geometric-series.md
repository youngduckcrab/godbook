---
title: (1 − cX)⁻ᵏ 의 계수
title_en: Coefficients of Negative Powers of 1 − cX
aliases: [기하급수의 거듭제곱의 계수, 음의 거듭제곱의 계수, 음이항 급수, coefficients of powers of a geometric series, negative binomial series]
kind: theorem
field: combinatorics
msc: ["05A15", "13F25"]
level: undergrad
summary: 단위원을 갖는 가환환 R 의 원소 c 와 자연수 k 에 대하여 형식적 멱급수 (1 − cX)⁻ᵏ 의 n차 계수는 이항계수 C(n + k − 1, k − 1) 을 정수배로 붙인 cⁿ 이다. 미분이나 수렴 없이 곱과 하키 스틱 항등식으로 증명하고, c = 1 이면 이 계수가 중복집합의 개수와 같다는 것과 실수에서는 정수배가 실수의 곱이라는 것을 함께 진술한다.
requires: [formal-power-series, invertible-formal-power-series, ring, ring-basic-properties, ring-examples, group-homomorphism, number-groups, power-in-a-group, laws-of-exponents, integers-modulo-n, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, binomial-coefficient, binomial-coefficient-identities, multiset, number-of-multisets, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "6.1 Generating Functions, 'Building Generating Functions' 소절의 '1,2,3,…' 묶음 글과 그 앞뒤 문단, source/sec_addtops-genfun.ptx:253–277; 'Multiplication and Partial Sums' 소절, 513–531; 6.1 Exercises 의 2번, source/exercises/addtops-genfun.ptx:49–83, 3번, 85–112, 11번, 214–221, 12번, 223–260; 3.5 Counting Multisets, Example 3.5.7, source/sec_counting-multisets.ptx:561–634"
    checked: original
    note: "출처는 1/(1 − x) 를 미분해 1/(1 − x)² 이 1, 2, 3, 4, … 의 생성함수라 하고('1,2,3,…' 묶음 글, 253–269), 한 번 더 미분해 1/(1 − x)³ 이 삼각수 1, 3, 6, 10, … 의 생성함수라 한다(271–277. 출처는 여기서 a_0 = 1 이지만 보통 T_0 = 0 이라고 덧붙인다). 513–531 은 1, 1, 1, … 과 1, 2, 3, … 의 곱이 부분합이 되어 1/(1 − x)³ 을 다시 얻는다고 적는다. 이 사이트의 증명은 이 '곱하면 부분합' 계산을 일반 c 와 일반 k 로 넓혀 귀납법으로 쓰고, 미분 대신 하키 스틱 항등식으로 계수를 닫힌 꼴로 만든다. 출처 6.1 은 일반 k 의 계수 C(n + k − 1, k − 1) 을 적지 않는다(검색어 binom, choose, (1-x)^, ^k — 6.1 본문과 연습문제 전체에서 (1 − x)², (1 − x)³, (1 − x²)², (1 − x³)², (1 + x)² 의 꼴만 나온다). 6.1 Exercises 의 3번은 삼각수의 생성함수를 미분, 차, 곱의 세 가지로 구하라고 하고, 11번은 1/(1 − x)² 이 1, 2, 3, … 의 생성함수인 까닭을 묻는다. 예시 '실수 계수의 c = 2 인 경우'는 x 를 3x 로 바꾸어 1/(1 − 3x) 를 얻는 출처 171–176 과 같은 발상(공비를 붙이기)을 세제곱에 쓴 것이다. 확인 질문 '정수 계수에서 $(1 + X)^{-3}$의 $n$차 계수는?'은 12번의 둘째 물음(1/(1 + x)² 과 1, −2, 3, −4, …)과 같은 발상이다(c = −1, 지수가 다르다). 6.1 Exercises 2번이 생성함수 3x/(1 + x)² 의 수열을 묻는 것(60)도 c = −1 인 같은 종류의 물음이다. (2)의 정수해의 개수는 출처 3.5절 Example 3.5.7 이 x_1 + ⋯ + x_5 = 13 의 0 이상인 정수해를 13 개의 돌과 4 개의 막대로 세어 C(17, 4) 를 얻는 것과 같은 대상이고, 확인 질문 '정수 계수에서 $(1 - X)^{-4}$의 $3$차 계수는 얼마이고 무엇을 세는가?'는 그 예의 첫째 물음과 같은 종류의 물음이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.1 Newton's Binomial Theorem, Theorem 3.1.1, Example 3.1.2, p.54"
    checked: original
    note: "출처 Example 3.1.2 는 양의 정수 n 에 대하여 (1 − x)^{−n} = Σ_{i=0}^∞ C(n + i − 1, n − 1) x^i 를 실수 지수의 이항정리(Theorem 3.1.1 — 출처는 증명을 'many introductory real analysis books' 에 미룬다)와 일반화한 이항계수의 계산, x 를 −x 로 바꾸기로 얻고, 이것이 {∞·1, …, ∞·n} 의 크기 i 인 부분중복집합의 개수의 생성함수라고 적는다. 이 항목의 (1)은 그 c = 1 의 꼴을 일반 c 로 넓히고, 증명을 형식적 멱급수의 곱과 하키 스틱 항등식으로 바꾼 것이다. (2)는 출처의 마지막 문장을 명제로 올렸다. 예시 '실수 계수의 c = 2 인 경우'의 (1 − 2X)⁻³ 은 Example 3.1.2 의 n = 3 인 꼴의 x 자리에 2x 를 둔 것과 같은 대상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(Levin 원본 전체의 convolution 검색, 경계 경우 k = 1, c = 0, n = 0). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$R$이 단위원 $1$을 갖는 가환환이라 하자. 형식적 멱급수환 $R[[X]]$, 계수 $\operatorname{coef}_n$, 기호 $\sum_{n \ge 0} a_n X^n$과 읽는 약속은 [[formal-power-series|형식적 멱급수환]]의 것이고, $c \in R$이면 $1 - cX$는 가역이다([[invertible-formal-power-series|형식적 멱급수의 역원]]의 (3)의 (i)). 정수배 $q \cdot a$는 [[ring|환]]의 것이고, 거듭제곱 $c^n$($c^0 = 1$)과 가역원의 음의 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 특히 자연수 $k$에 대하여 $(1 - cX)^{-k}$는 그 항목의 (8)에 의해
$$
\begin{aligned}
(1 - cX)^{-k} &= \bigl((1 - cX)^{-1}\bigr)^{k} \\
&= \bigl((1 - cX)^{k}\bigr)^{-1}
\end{aligned}
$$
이다. 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다.

1. (계수) $c \in R$이고 $k$가 자연수이면 $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   &\operatorname{coef}_n\bigl((1 - cX)^{-k}\bigr) \\
   &\quad = C(n + k - 1, k - 1) \cdot c^n
   \end{aligned}
   $$
   이다. 곧 $(1 - cX)^{-k} = \sum_{n \ge 0} \bigl(C(n + k - 1, k - 1) \cdot c^n\bigr) X^n$이다. 특히 $k = 2$이면 $n$차 계수는 $(n + 1) \cdot c^n$이다.
2. (중복집합의 개수) $R = \mathbb{Z}$이고 $k$가 자연수이면 $(1 - X)^{-k}$의 $n$차 계수는 정수 $C(n + k - 1, k - 1)$이다. 이 수는 방정식 $x_1 + \cdots + x_k = n$의 $0$ 이상인 정수해의 개수, 곧 [[number-of-multisets|중복집합의 개수 (별과 막대)]]의 $|\mathcal{X}(k, n)|$이고, 원소를 $k$개 갖는 집합 위의 크기가 $n$인 [[multiset|중복집합]]의 개수이다.
3. (실수의 경우) $R = \mathbb{R}$([[ring-examples|환의 예]]의 (2))이면 모든 정수 $q$와 실수 $a$에서 정수배 $q \cdot a$는 정수 $q$를 실수로 본 곱 $qa$와 같다([[real-number-arithmetic|실수의 계산 법칙]]의 (K7)). 따라서 실수 $c$와 자연수 $k$에 대하여 $(1 - cX)^{-k}$의 $n$차 계수는 실수의 곱 $C(n + k - 1, k - 1)\, c^n$이다.
:::

:::english
Let $R$ be a commutative ring with unity $1$. The ring of formal power series $R[[X]]$, the coefficients $\operatorname{coef}_n$, the symbol $\sum_{n \ge 0} a_n X^n$ and the reading convention are as in the entry on the ring of formal power series, and for $c \in R$ the element $1 - cX$ is invertible ((3)(i) of the entry on invertible formal power series). Integer multiples $q \cdot a$ are as in the entry on rings, and powers $c^n$ ($c^0 = 1$) and negative powers of units are as in the entry on finite products and powers in a commutative ring. In particular, for a natural number $k$, by (8) of that entry
$$
\begin{aligned}
(1 - cX)^{-k} &= \bigl((1 - cX)^{-1}\bigr)^{k} \\
&= \bigl((1 - cX)^{k}\bigr)^{-1}.
\end{aligned}
$$
Binomial coefficients $C(n, k)$ are as in the entry on binomial coefficients.

1. (Coefficients) If $c \in R$ and $k$ is a natural number, then for every integer $n \ge 0$
   $$
   \begin{aligned}
   &\operatorname{coef}_n\bigl((1 - cX)^{-k}\bigr) \\
   &\quad = C(n + k - 1, k - 1) \cdot c^n.
   \end{aligned}
   $$
   That is, $(1 - cX)^{-k} = \sum_{n \ge 0} \bigl(C(n + k - 1, k - 1) \cdot c^n\bigr) X^n$. In particular, for $k = 2$ the coefficient of degree $n$ is $(n + 1) \cdot c^n$.
2. (Number of multisets) If $R = \mathbb{Z}$ and $k$ is a natural number, the coefficient of degree $n$ of $(1 - X)^{-k}$ is the integer $C(n + k - 1, k - 1)$. This number is the number of solutions in integers at least $0$ of the equation $x_1 + \cdots + x_k = n$, that is, $|\mathcal{X}(k, n)|$ of the entry on the number of multisets (stars and bars), and it is the number of multisets of size $n$ on a set with $k$ elements.
3. (The real case) If $R = \mathbb{R}$ ((2) of the entry on examples of rings), then for every integer $q$ and real number $a$ the integer multiple $q \cdot a$ equals the product $qa$ with the integer $q$ regarded as a real number ((K7) of the entry on real arithmetic). Hence for a real number $c$ and a natural number $k$, the coefficient of degree $n$ of $(1 - cX)^{-k}$ is the product of real numbers $C(n + k - 1, k - 1)\, c^n$.
:::

## 직관

$(1 - cX)^{-1}$은 계수가 $1, c, c^2, \dots$인 급수입니다. 어떤 급수 $f$에 이것을 곱하면 $n$차 계수는 $\sum_{j=0}^{n} \operatorname{coef}_j(f)\, c^{n-j}$, 곧 $f$의 계수를 $c$의 거듭제곱으로 무게를 달아 처음부터 더한 것이 됩니다. $c = 1$이면 이것은 [[generating-function|수열의 생성함수]]의 (6)의 부분합입니다. 그래서 $(1 - X)^{-1}$을 $k$번 곱하는 것은 모든 계수가 $1$인 수열에서 시작해 부분합을 $k - 1$번 취하는 것이고, $1, 1, 1, \dots$에서 $1, 2, 3, \dots$, 다시 $1, 3, 6, 10, \dots$가 나옵니다.

이항계수 $C(i, l)$을 $i$를 행, $l$을 열로 하는 표에 늘어놓으면, 부분합을 한 번 취하는 것은 한 열을 따라 위에서부터 더하는 것이고, 하키 스틱 항등식은 그 합이 바로 오른쪽 열의 한 칸이라고 말합니다. 그래서 $k$번째 열의 수 $C(n + k - 1, k - 1)$이 나옵니다. $c$가 $1$이 아니면 각 계수에 $c^n$이 함께 붙을 뿐입니다. $c^j$와 $c^{n-j}$를 곱하면 늘 $c^n$이 되기 때문입니다.

이 계수는 정수 $C(n + k - 1, k - 1)$을 환 $R$의 원소 $c^n$에 정수배로 붙인 것입니다. $R$에 따라 이 정수배는 $0$이 될 수 있습니다(아래 예시 '표수가 2 인 환에서의 c = 1, k = 2').

## 증명

:::idea
$(1 - cX)^{-(k+1)} = (1 - cX)^{-k}(1 - cX)^{-1}$의 계수를 곱의 정의로 쓰면 $c^n$이 공통으로 빠지고 이항계수의 합이 남는다. 그 합을 하키 스틱 항등식으로 닫는다.
:::

:::hint
$k$에 대한 귀납법을 쓴다. $k = 1$은 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (3)의 (i)이다.
:::

:::hint
정수배를 모으려면 $q$에 $q \cdot x$를 대응시키는 함수가 덧셈군 $(\mathbb{Z}, +)$에서 $(R, +)$로의 군 준동형이라는 것을 쓴다.
:::

:::proof
**쓰는 사실.** "급수의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n), "역원의 (n)"은 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (n), "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n), "곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n), "기본 성질의 (n)"은 [[ring-basic-properties|환의 기본 성질]]의 (n), "이항계수의 (n)"은 [[binomial-coefficient|이항계수]]의 (n)이다. 정수의 순서와 계산은 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. $G = (1 - cX)^{-1}$로 둔다. 역원의 (3)의 (i)에 의해 모든 $n$에서 $\operatorname{coef}_n(G) = c^n$이다.

**정수배 모으기.** $x \in R$을 하나 정하고 정수 $q$에 $q \cdot x$를 대응시키는 함수 $\varphi_x : \mathbb{Z} \to R$을 생각한다. [[laws-of-exponents|지수법칙]]의 (6)에 의해 $\varphi_x(q) + \varphi_x(r) = (q + r) \cdot x = \varphi_x(q + r)$이므로 $\varphi_x$는 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서 $(R, +)$로의 [[group-homomorphism|군 준동형]]이다. 따라서 합의 (7)에 의해, $m \le j \le l$에서 정해진 정수 $q_j$에 대하여
$$
\sum_{j=m}^{l} (q_j \cdot x) = \Bigl(\sum_{j=m}^{l} q_j\Bigr) \cdot x
$$
이다($m - 1 \le l$. 오른쪽의 합은 $(\mathbb{Z}, +)$에서의 합이다). 이것을 (가)라 부른다.

**(1)의 증명.** 자연수 $k$에 대하여 $T(k)$를 "$0$ 이상인 모든 정수 $n$에서 $\operatorname{coef}_n(G^k) = C(n + k - 1, k - 1) \cdot c^n$"으로 두고 [[mathematical-induction|수학적 귀납법]]으로 보인다. 곱의 (8)에 의해 $(1 - cX)^{-k} = G^k$이다.

*기초 단계.* 곱의 (6)의 (i)에 의해 $G^1 = G$이므로 $\operatorname{coef}_n(G^1) = c^n$이다. 이항계수의 (2)에 의해 $C(n, 0) = 1$이고 [[ring|환]]의 정수배에서 $1 \cdot c^n = c^n$이므로 $T(1)$이 참이다.

*귀납 단계.* $T(k)$가 참이라 하고 $n \ge 0$이라 하자. 곱의 (6)의 (i)에 의해 $G^{k+1} = G^k G$이고, 급수의 곱의 정의에 의해
$$
\begin{aligned}
&\operatorname{coef}_n(G^{k+1}) \\
&\quad = \sum_{j=0}^{n} \operatorname{coef}_j(G^k)\, \operatorname{coef}_{n-j}(G)
\end{aligned}
$$
이다. $0 \le j \le n$이면 $n - j \ge 0$이므로((Z7)) $T(k)$와 기본 성질의 (5), 곱의 (6)의 (ii)에 의해 그 항은
$$
\begin{aligned}
&\bigl(C(j + k - 1, k - 1) \cdot c^j\bigr) c^{n-j} \\
&\quad = C(j + k - 1, k - 1) \cdot (c^j c^{n-j}) \\
&\quad = C(j + k - 1, k - 1) \cdot c^n
\end{aligned}
$$
이다($j + (n - j) = n$). 합의 (3)과 (가)를 $x = c^n$에 쓰면
$$
\begin{aligned}
&\operatorname{coef}_n(G^{k+1}) \\
&\quad = \Bigl(\sum_{j=0}^{n} C(j + k - 1, k - 1)\Bigr) \cdot c^n
\end{aligned}
$$
이다. 합의 (5)를 $t = k - 1$로 쓰면($(i - (k - 1)) + k - 1 = i$)
$$
\begin{aligned}
&\sum_{j=0}^{n} C(j + k - 1, k - 1) \\
&\quad = \sum_{i=k-1}^{n+k-1} C(i, k - 1)
\end{aligned}
$$
이다. $k - 1 \ge 0$이고 $n \ge 0$이므로 $k - 1 \le n + k - 1$이고, [[binomial-coefficient-identities|이항계수의 항등식]]의 (2)의 둘째 등식을 $k - 1$과 $n + k - 1$에 쓰면 이 합은 $C(n + k, k)$이다. $C(n + k, k) = C(n + (k + 1) - 1, (k + 1) - 1)$이므로 $T(k + 1)$이 참이다.

$k = 2$이면 이항계수의 (2)에 의해 $C(n + 1, 1) = n + 1$이다.

**(2)의 증명.** $R = \mathbb{Z}$, $c = 1$에 (1)을 쓰면 계수는 $C(n + k - 1, k - 1) \cdot 1^n$이다. 곱의 (6)의 (v)에 의해 $1^n = 1$이고, [[power-in-a-group|군의 거듭제곱]]의 (6)에 의해 $(\mathbb{Z}, +)$에서의 정수배 $q \cdot 1$은 정수의 곱 $q1 = q$이다. 따라서 계수는 $C(n + k - 1, k - 1)$이다. 나머지는 [[number-of-multisets|중복집합의 개수 (별과 막대)]]의 (1)과 (3)이다($k \ge 1$, $n \ge 0$).

**(3)의 증명.** [[real-number-arithmetic|실수의 계산 법칙]]의 (K7)에 의해 정수는 실수이고 정수끼리의 합과 곱은 실수로서 계산한 것과 같다. 먼저 모든 정수 $q$에서 환 $\mathbb{R}$의 정수배 $q \cdot 1$이 실수 $q$와 같음을 보인다. [[ring|환]]의 정수배에 의해 $1 \cdot 1 = 1$, $0 \cdot 1 = 0$이다. 자연수 $q$에서 $q \cdot 1 = q$이면 $(q + 1) \cdot 1 = q \cdot 1 + 1 = q + 1$이므로 수학적 귀납법에 의해 모든 자연수 $q$에서 $q \cdot 1 = q$이다. $q < 0$이면 $m = -q$는 자연수이고((Z5), (Z7)) 정수배의 규칙 $(-m) \cdot 1 = -(m \cdot 1)$([[laws-of-exponents|지수법칙]]의 (6))에 의해 $q \cdot 1 = -m = q$이다((K7): 정수의 음수는 실수의 덧셈 역원). (Z5)에 의해 모든 정수는 자연수이거나 $0$이거나 음수이므로 모든 정수 $q$에서 $q \cdot 1 = q$이다. 이제 기본 성질의 (6)에 의해 $q \cdot a = (q \cdot 1)a = qa$이다. 계수에 관한 문장은 (1)에서 나온다(환 $\mathbb{R}$의 곱과 거듭제곱은 [[ring-examples|환의 예]]의 (2)에 의해 실수의 곱으로 계산한 것이다).
:::

## 예시와 반례

:::example[실수 계수의 c = 2 인 경우]
$\mathbb{R}[[X]]$에서 $(1 - 2X)^{-3}$의 계수는 (1)과 (3)에 의해 $C(n + 2, 2)\, 2^n$이고, 처음 네 계수는
$$
\begin{aligned}
&1 \cdot 1, \ 3 \cdot 2, \ 6 \cdot 4, \ 10 \cdot 8 \\
&= 1, \ 6, \ 24, \ 80
\end{aligned}
$$
입니다. 곱으로 직접 확인하면, (1)의 $k = 2$에 의해 $(1 - 2X)^{-2}$의 계수는 $(n + 1)2^n$, 곧 $1, 4, 12, 32$이고, 여기에 계수가 $1, 2, 4, 8$인 $(1 - 2X)^{-1}$을 곱한 $3$차 계수는 $1 \cdot 8 + 4 \cdot 4 + 12 \cdot 2 + 32 \cdot 1 = 80$입니다.
:::

:::example[표수가 2 인 환에서의 c = 1, k = 2]
$R = \mathbb{Z}_2$([[integers-modulo-n|법 n의 정수]])이면 (1)에 의해 $(1 - X)^{-2}$의 $n$차 계수는 $(n + 1) \cdot [1] = [n + 1]$입니다([[power-in-a-group|군의 거듭제곱]]의 (7)). $n$이 짝수이면 $n + 1$은 홀수이므로 $[1]$이고, $n$이 홀수이면 $n + 1$은 짝수이므로 $[0]$입니다([[even-and-odd|짝수와 홀수]]). 곧 계수가 $[1], [0], [1], [0], \dots$입니다. 실제로 $\mathbb{Z}_2[[X]]$에서 $(1 - X)^2 = 1 - [2]X + X^2 = 1 + X^2 = 1 - X^2$이므로, [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (3)의 (iii)의 $(1 - X^2)^{-1}$과 같은 급수입니다.
:::

:::counterexample[거듭제곱의 계수와 계수의 거듭제곱]
$\mathbb{Z}[[X]]$에서 $(1 - X)^{-1}$의 $1$차 계수는 $1$이고 그 제곱도 $1$이지만, (1)에 의해 $(1 - X)^{-2}$의 $1$차 계수는 $(1 + 1) \cdot 1 = 2$입니다. 거듭제곱한 급수의 계수는 계수를 거듭제곱한 것이 아니라 곱의 계수 식으로 여러 항을 모은 것입니다.
:::

## 확인 질문

:::check[정수 계수에서 $(1 + X)^{-3}$의 $n$차 계수는?]
$1 + X = 1 - (-1)X$이므로 (1)을 $c = -1$, $k = 3$에 쓰면 $C(n + 2, 2) \cdot (-1)^n$이고, [[power-in-a-group|군의 거듭제곱]]의 (6)에 의해 이것은 정수의 곱 $C(n + 2, 2)(-1)^n$입니다. 처음 네 계수는 $1, -3, 6, -10$입니다.
:::

:::check[정수 계수에서 $(1 - X)^{-4}$의 $3$차 계수는 얼마이고 무엇을 세는가?]
(2)에 의해 $C(3 + 4 - 1, 4 - 1) = C(6, 3) = 20$이고, 이것은 $x_1 + x_2 + x_3 + x_4 = 3$의 $0$ 이상인 정수해의 개수, 곧 원소가 $4$개인 집합 위의 크기가 $3$인 중복집합의 개수입니다.
:::
