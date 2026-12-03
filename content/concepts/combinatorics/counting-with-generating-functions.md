---
title: 생성함수로 세기
title_en: Counting with Generating Functions
aliases: [지시 급수, 정수해의 개수와 생성함수, 생성함수의 곱으로 세기, counting solutions with generating functions, indicator series]
kind: theorem
field: combinatorics
msc: ["05A15"]
level: undergrad
summary: 0 이상인 정수의 부분집합 S₁, …, Sₖ 가 주어질 때 x₁ + ⋯ + xₖ = n 이고 모든 xᵢ ∈ Sᵢ 인 0 이상인 정수의 열의 개수는, 각 Sᵢ 의 원소의 차수에서 계수가 1 이고 나머지 계수가 0 인 정수 계수 형식적 멱급수들의 곱의 n차 계수이다. Sᵢ 는 무한집합이어도 된다.
requires: [set, subset, function, injective-surjective-bijective, inverse-function, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, mathematical-induction, well-ordering-principle, prime-number, even-and-odd, ring, ring-examples, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, formal-power-series, invertible-formal-power-series, generating-function, coefficients-of-powers-of-geometric-series, sum-over-a-finite-set, counting-by-fibres, number-of-functions, number-of-subsets-of-given-size, multiset, number-of-multisets, binomial-coefficient]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "3.1 Newton's Binomial Theorem, Example 3.1.3, Example 3.1.4, p.55, Example 3.1.5, p.56; Exercises 3.1, p.56; 1.2 Combinations and permutations, 절 머리 글, p.11"
    checked: original
    note: "출처 Example 3.1.3 은 x_1 + x_2 + x_3 + x_4 = 17 이고 0 ≤ x_1 ≤ 2, 0 ≤ x_2 ≤ 5, 0 ≤ x_3 ≤ 5, 2 ≤ x_4 ≤ 6 인 해의 개수를 다항식 (1 + x + x²)(1 + ⋯ + x⁵)²(x² + ⋯ + x⁶) 의 x¹⁷ 의 계수로 구하고(답 4, 전개는 컴퓨터 대수 체계로), 그 까닭을 '각 인수에서 항을 하나씩 골라 지수의 합이 k 가 되는 방법의 수'라는 한 문단으로 설명한다. Example 3.1.4 는 x_1 의 위 한계를 없애 (1 − x)⁻¹ 을 인수로 쓰고, Example 3.1.5 는 x_1 이 홀수, x_2 가 짝수인 경우의 생성함수를 x/((1 − x²)²(1 − x)) 로 적는다. 이 항목의 (1)은 그 설명 문단을 명제로 적어 섬유로 나누어 세기와 귀납법으로 증명한 것이고, (2)의 (i), (iii), (iv)는 Example 3.1.3–3.1.5 가 쓰는 인수 (1 − x)⁻¹, 1 + x + ⋯ + x⁵ 같은 다항식, 1 + x² + x⁴ + ⋯ 를 지시 급수로 적은 것이다. 예시 '면이 1, 2, 3 인 주사위 셋'은 Example 3.1.3 과 같은 발상(위아래 한계가 있는 변수의 곱)을 작은 수에 쓴 것이다. 예시 '한 변수는 많아야 1'은 Exercises 3.1 의 9번(금색 초는 많아야 하나)의 인수 1 + x 와 같은 발상이다. 확인 질문 '$x_1 \\ge 1$, $x_2 \\ge 1$이고 $x_1 + x_2 = n$인 정수해는 몇 개인가?'는 Exercises 3.1 의 5번처럼 아래 한계가 있는 변수를 X^c(1 − X)⁻¹ 로 나타내는 물음이다. 반례 '순서를 따지지 않는 세기'는 출처 1.2절 머리 글(p.11)이 빨간 주사위와 초록 주사위를 구별하면 결과가 36 가지, 구별하지 않으면 21 가지라고 적는 것과 같은 발상이다."
  - ref: levin-discrete-mathematics
    loc: "6.1 Generating Functions, 'Multiplication and Partial Sums' 소절, source/sec_addtops-genfun.ptx:461–546; 3.5 Counting Multisets, Example 3.5.7, source/sec_counting-multisets.ptx:561–634, 읽기 질문 rq-counting-multisets-nonex, 662–730; 3.7 Probability, Practice Problems 의 7번, source/practice/counting-probability.ptx:363–420"
    checked: original
    note: "출처는 두 생성함수의 곱의 계수가 a_0b_n + a_1b_{n−1} + ⋯ + a_nb_0 꼴이 된다는 것(468–482)과 1, 1, 1, … 을 곱하면 부분합이 된다는 것(513–545)을 보이지만, 곱의 계수를 방정식의 해의 개수로 읽는 일은 6.1 에서 하지 않는다(검색어 how many, count, x_1 +, number of ways, solution — 6.1 본문과 연습문제에서 앞의 셋은 0건이고, 'number of ways' 는 수열을 나타내는 방법을 말하는 90줄 하나, 본문의 'solution' 은 풀이 머리말과 점화식의 해(632)뿐이다). 이 항목의 증명은 출처의 곱의 계수 식을 귀납 단계에 쓴다. 확인 질문 '$x_1 \\ge 1$, $x_2 \\ge 1$이고 $x_1 + x_2 = n$인 정수해는 몇 개인가?'는 출처 3.5절 Example 3.5.7 의 둘째 물음(x_1 + ⋯ + x_5 = 13 의 해 가운데 모든 x_i > 0 인 것)과 같은 종류의 물음이다(출처는 별과 막대로 센다). 예시 '면이 1, 2, 3 인 주사위 셋'은 3.7절 Practice Problems 7번(면이 4, 6, 8 개인 주사위 셋의 눈의 합이 6 일 확률 — 힌트는 경우를 늘어놓거나 별과 막대를 쓰라고 한다)과 같은 발상이고, 반례 '순서를 따지지 않는 세기'는 3.5절 읽기 질문(rq-counting-multisets-nonex)의 '똑같은 6면 주사위 셋을 굴려 나오는 수의 조합'을 별과 막대로 세는 선택지와 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Levin 생성함수 절의 중근·해의 개수 주장 원문 검색, 중근 계수 식과 주사위 예 재계산). 독립 검토 없음."
added: 2026-12-03
---

:::statement
$\mathbb{Z}_{\ge 0}$, $R$의 수열과 그 생성함수, 형식적 멱급수환 $\mathbb{Z}[[X]]$와 계수 $\operatorname{coef}_n$은 [[generating-function|수열의 생성함수]]와 [[formal-power-series|형식적 멱급수환]]의 것이고, $\mathbb{Z}[[X]]$의 원소의 열의 곱(길이 $0$이면 빈 곱 $1$)은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. 함수 전체의 집합 $\mathbb{Z}_{\ge 0}^{\{1, \dots, k\}}$의 원소 $x$를 길이 $k$인 열 $x_1, \dots, x_k$로 쓰고, 지시함수 $c_S$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 것이다.

**지시 급수.** $S \subseteq \mathbb{Z}_{\ge 0}$이면 $c_S : \mathbb{Z}_{\ge 0} \to \{0, 1\}$의 값을 정수로 보아 $c_S$를 $\mathbb{Z}$의 수열로 보고, 그 생성함수를 $S$의 **지시 급수**(indicator series)라 하여 $g_S$로 쓴다. 곧 $g_S \in \mathbb{Z}[[X]]$는 $n \in S$이면 $n$차 계수가 $1$이고 $n \notin S$이면 $n$차 계수가 $0$인 급수이다.

$k$가 $0$ 이상인 정수이고 $1 \le i \le k$인 정수 $i$마다 $\mathbb{Z}_{\ge 0}$의 부분집합 $S_i$가 정해져 있다고 하자. $S_i$는 무한집합이어도 된다. $0$ 이상인 정수 $n$에 대하여
$$
\begin{aligned}
W(n) = \Bigl\{x \in {}&\mathbb{Z}_{\ge 0}^{\{1, \dots, k\}} : \sum_{i=1}^{k} x_i = n, \\
&\text{모든 } i \text{에서 } x_i \in S_i\Bigr\}
\end{aligned}
$$
로 둔다. 곧 $W(n)$은 방정식 $x_1 + \cdots + x_k = n$의 해 가운데 모든 $x_i$가 $S_i$에 속하는 것 전체이다. 기호 $W(n)$은 이 항목 안에서 쓰는 이름이다.

1. (곱의 계수로 세기) $0$ 이상인 모든 정수 $n$에서 $W(n)$은 유한집합이고
   $$
   |W(n)| = \operatorname{coef}_n(g_{S_1} g_{S_2} \cdots g_{S_k})
   $$
   이다.
2. (자주 쓰는 지시 급수)
   - (i) $g_{\mathbb{Z}_{\ge 0}} = (1 - X)^{-1}$이다.
   - (ii) $c$가 $0$ 이상인 정수이고 $S = \{n \in \mathbb{Z}_{\ge 0} : c \le n\}$이면 $g_S = X^c (1 - X)^{-1}$이다.
   - (iii) $N$이 $0$ 이상인 정수이고 $S \subseteq \{0, \dots, N\}$이면 $g_S = \sum_{j=0}^{N} c_S(j) X^j$이고, 이것은 다항식이다.
   - (iv) $S$가 $0$ 이상인 짝수 전체이면 $g_S = (1 - X^2)^{-1}$이다.
3. (모든 $S_i$가 $\mathbb{Z}_{\ge 0}$인 경우) $k$가 자연수이고 모든 $S_i$가 $\mathbb{Z}_{\ge 0}$이면 $|W(n)| = C(n + k - 1, k - 1)$이다. 이것은 [[number-of-multisets|중복집합의 개수 (별과 막대)]]의 (1)의 개수와 같다.
:::

:::english
$\mathbb{Z}_{\ge 0}$, sequences in $R$ and their generating functions, the ring of formal power series $\mathbb{Z}[[X]]$ and the coefficients $\operatorname{coef}_n$ are as in the entries on generating functions of sequences and on the ring of formal power series, and the product of a list of elements of $\mathbb{Z}[[X]]$ (the empty product $1$ for length $0$) is as in the entry on finite products and powers in a commutative ring. An element $x$ of the set of functions $\mathbb{Z}_{\ge 0}^{\{1, \dots, k\}}$ is written as the list $x_1, \dots, x_k$ of length $k$, and the indicator function $c_S$ is as in (5) of the entry on the number of functions and of subsets.

**Indicator series.** For $S \subseteq \mathbb{Z}_{\ge 0}$, regard the values of $c_S : \mathbb{Z}_{\ge 0} \to \{0, 1\}$ as integers, so that $c_S$ is a sequence in $\mathbb{Z}$; its generating function is called the **indicator series** of $S$ and written $g_S$. That is, $g_S \in \mathbb{Z}[[X]]$ is the series whose coefficient of degree $n$ is $1$ if $n \in S$ and $0$ if $n \notin S$.

Let $k$ be an integer at least $0$, and for each integer $i$ with $1 \le i \le k$ let a subset $S_i$ of $\mathbb{Z}_{\ge 0}$ be given. The $S_i$ may be infinite. For an integer $n \ge 0$ put
$$
\begin{aligned}
W(n) = \Bigl\{x \in {}&\mathbb{Z}_{\ge 0}^{\{1, \dots, k\}} : \sum_{i=1}^{k} x_i = n, \\
&x_i \in S_i \text{ for all } i\Bigr\}.
\end{aligned}
$$
That is, $W(n)$ is the set of solutions of $x_1 + \cdots + x_k = n$ with every $x_i$ in $S_i$. The symbol $W(n)$ is a name used only in this entry.

1. (Counting by coefficients of a product) For every integer $n \ge 0$, $W(n)$ is a finite set and
   $$
   |W(n)| = \operatorname{coef}_n(g_{S_1} g_{S_2} \cdots g_{S_k}).
   $$
2. (Frequently used indicator series)
   - (i) $g_{\mathbb{Z}_{\ge 0}} = (1 - X)^{-1}$.
   - (ii) If $c$ is an integer at least $0$ and $S = \{n \in \mathbb{Z}_{\ge 0} : c \le n\}$, then $g_S = X^c (1 - X)^{-1}$.
   - (iii) If $N$ is an integer at least $0$ and $S \subseteq \{0, \dots, N\}$, then $g_S = \sum_{j=0}^{N} c_S(j) X^j$, which is a polynomial.
   - (iv) If $S$ is the set of all even integers at least $0$, then $g_S = (1 - X^2)^{-1}$.
3. (All $S_i$ equal to $\mathbb{Z}_{\ge 0}$) If $k$ is a natural number and every $S_i$ is $\mathbb{Z}_{\ge 0}$, then $|W(n)| = C(n + k - 1, k - 1)$. This is the number in (1) of the entry on the number of multisets (stars and bars).
:::

## 직관

곱 $g_{S_1} \cdots g_{S_k}$를 전개한다고 생각해 봅시다. 각 인수에서 항 $X^{x_i}$($x_i \in S_i$)를 하나씩 골라 곱하면 $X^{x_1 + \cdots + x_k}$가 되고, 같은 차수끼리 모으면 $X^n$의 계수는 지수의 합이 $n$이 되도록 고르는 방법의 수입니다. 출처 Guichard 는 이 설명으로 끝내지만, 무한히 많은 항의 "전개"는 형식적 멱급수의 곱의 정의가 아니므로 이 사이트는 마지막 변수 $x_k$의 값으로 나누어 세는 귀납법으로 증명합니다. 곱의 계수 식 $\sum_{j=0}^{n} \operatorname{coef}_j(g)\operatorname{coef}_{n-j}(h)$가 바로 "마지막 변수가 $j$이고 나머지의 합이 $n - j$"로 나누어 센 것입니다.

$x_i \in S_i$라는 조건이 변수마다 따로 주어진다는 것이 중요합니다. 그래서 조건이 인수 하나씩에 들어가고, 개수가 곱의 계수가 됩니다. 해는 순서를 따지는 열이므로, 순서를 무시하고 세는 문제에는 이 정리를 그대로 쓸 수 없습니다(아래 반례).

## 증명

:::idea
$k$에 대한 귀납법을 쓴다. $W(n)$을 마지막 좌표 $x_{k+1} = j$로 나누면, $j \in S_{k+1}$일 때 그 조각은 앞의 $k$개 변수의 합이 $n - j$인 해와 일대일로 대응하고, 조각의 개수를 모두 더한 것이 곱의 계수 식이다.
:::

:::hint
조각의 크기는 $\operatorname{coef}_j(g_{S_{k+1}})$과 앞의 $k$개에 대한 개수의 곱으로 쓸 수 있다. $j \notin S_{k+1}$이면 조각이 공집합이고 그 계수가 $0$이다.
:::

:::proof
**쓰는 사실.** "급수의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n), "생성함수의 (n)"은 [[generating-function|수열의 생성함수]]의 (n), "곱의 (n)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n), "합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n)이다. 정수의 계산과 부등식은 [[prime-number|소수]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. 환 $\mathbb{Z}$는 [[ring-examples|환의 예]]의 (1)의 것이다. 생성함수의 (1)에 의해 $\operatorname{coef}_n(g_S) = c_S(n)$이다.

**(2).** 두 급수가 같은 것은 모든 계수가 같을 때이므로 계수를 비교한다. (i): [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (3)의 (ii)에 의해 $(1 - X)^{-1}$의 모든 계수는 $1$이고, 모든 $n$이 $\mathbb{Z}_{\ge 0}$에 속한다. (ii): 생성함수의 (4)에 의해 $X^c(1 - X)^{-1}$의 $n$차 계수는 $n < c$이면 $0$, $n \ge c$이면 $1$이고, 이것은 $c_S(n)$이다. (iii): [[polynomial-ring|다항식환]]의 (5)의 (i)과 급수의 (3)의 (i)에 의해 $\sum_{j=0}^{N} c_S(j) X^j$는 $n \le N$에서 $n$차 계수가 $c_S(n)$이고 $n > N$에서 $0$인 다항식이다. $n > N$이면 $n \notin \{0, \dots, N\}$이므로 $n \notin S$, 곧 $c_S(n) = 0$이다. (iv): 역원의 (3)의 (iii)에 의해 $(1 - X^2)^{-1}$의 $n$차 계수는 $n$이 짝수이면 $1$, 홀수이면 $0$이고, 이것은 $c_S(n)$이다.

**(1).** $0$ 이상인 정수 $k$에 대하여 $T(k)$를 "$\mathbb{Z}_{\ge 0}$의 부분집합의 길이 $k$인 모든 열 $S_1, \dots, S_k$와 $0$ 이상인 모든 정수 $n$에서 $W(n)$은 유한집합이고 $|W(n)| = \operatorname{coef}_n(g_{S_1} \cdots g_{S_k})$이다"로 두고, 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]으로 보인다.

*기초 단계.* $k = 0$이면 [[finite-set|유한집합과 원소의 개수]]의 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이고, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (1)에 의해 $\mathbb{Z}_{\ge 0}^{\emptyset} = \{\emptyset\}$이다. 합의 (1)에 의해 빈 열의 합은 $0$이고, "모든 $i$에서 $x_i \in S_i$"는 $i$가 없으므로 참이다. 따라서 $W(0) = \{\emptyset\}$은 원소를 $1$개 갖고, $n \ge 1$이면 $W(n) = \emptyset$이다. 곱의 (1)에 의해 빈 곱은 $1$이고, 급수의 (1)에 의해 단위원 $1$의 $0$차 계수는 $1$, 나머지 계수는 $0$이다. 따라서 $T(0)$이 참이다.

*귀납 단계.* $T(k)$가 참이라 하고, 길이 $k + 1$인 열 $S_1, \dots, S_{k+1}$과 $n \ge 0$을 잡자. 이 열로 만든 집합을 $W(n)$, 처음 $k$개 $S_1, \dots, S_k$로 만든 집합을 $W'(m)$($m \ge 0$)으로 쓰고, $g = g_{S_{k+1}}$, $P = g_{S_1} \cdots g_{S_k}$로 둔다.

$x \in W(n)$이면 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 제한 $x' = x|_{\{1, \dots, k\}}$은 $\mathbb{Z}_{\ge 0}^{\{1, \dots, k\}}$의 원소이고 합의 (2)에 의해 $n = \sum_{i=1}^{k} x_i + x_{k+1}$이다. $x'$은 $\{1, \dots, k\}$ 위의 [[multiset|중복집합]]이므로 그 항목의 (2)에 의해 $\sum_{i=1}^{k} x_i$는 그 크기와 같은 정수이며, 크기는 $0$ 이상인 값의 합이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)에 의해 $0$ 이상이다. 따라서 (Z7)에 의해 $0 \le x_{k+1} \le n$이다. 그러므로 $p(x) = x_{k+1}$로 정한 함수 $p : W(n) \to \{0, \dots, n\}$이 있다.

$j \in \{0, \dots, n\}$의 섬유 $p^{-1}(\{j\})$를 센다. $j \notin S_{k+1}$이면 $W(n)$의 원소는 $x_{k+1} \in S_{k+1}$이므로 $p^{-1}(\{j\}) = \emptyset$이고, 그 원소의 개수 $0$은 $c_{S_{k+1}}(j) \cdot |W'(n - j)| = 0$이다. $j \in S_{k+1}$이면 $x$를 $x'$으로 보내는 함수 $p^{-1}(\{j\}) \to W'(n - j)$가 전단사이다. 실제로 $x \in p^{-1}(\{j\})$이면 $x'$의 합은 $n - j$이고 $i \le k$에서 $x_i \in S_i$이므로 $x' \in W'(n - j)$이다. 함수의 개수와 멱집합의 원소의 개수의 (2)에 의해 $x$에 $(x', x_{k+1})$을 대응시키는 함수는 단사이므로 이 함수도 단사이다. 거꾸로 $y \in W'(n - j)$이면 $x = y \cup \{(k + 1, j)\}$는 $x' = y$, $x_{k+1} = j \in S_{k+1}$이고 합이 $(n - j) + j = n$이므로 $x \in p^{-1}(\{j\})$이다. $n - j \ge 0$이므로 $T(k)$에 의해 $W'(n - j)$는 원소를 $\operatorname{coef}_{n-j}(P)$개 갖는 유한집합이고, 유한집합과 원소의 개수의 (F3), (F4)에 의해 섬유도 그만큼 갖는다. 이것은 $c_{S_{k+1}}(j) \cdot \operatorname{coef}_{n-j}(P) = 1 \cdot \operatorname{coef}_{n-j}(P)$이다.

어느 경우든 섬유는 원소를 $\operatorname{coef}_j(g)\operatorname{coef}_{n-j}(P)$개 갖는 유한집합이다. [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (4)에 의해 $\{0, \dots, n\}$은 유한집합이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $W(n)$은 유한집합이고, 같은 두 항목에 의해
$$
\begin{aligned}
|W(n)| &= \sum_{j \in \{0, \dots, n\}} \bigl|p^{-1}(\{j\})\bigr| \\
&= \sum_{j=0}^{n} \operatorname{coef}_j(g) \operatorname{coef}_{n-j}(P)
\end{aligned}
$$
이다(오른쪽은 $(\mathbb{Z}, +)$에서의 합. 합의 (3)). 급수의 곱의 정의에 의해 이것은 $\operatorname{coef}_n(gP)$이고, 급수의 (1)(가환)과 곱의 (2)에 의해 $gP = P g = g_{S_1} \cdots g_{S_{k+1}}$이다. 따라서 $T(k + 1)$이 참이다.

**(3).** 모든 $S_i$가 $\mathbb{Z}_{\ge 0}$이면 (2)의 (i)에 의해 $g_{S_1} \cdots g_{S_k}$는 모든 항이 $(1 - X)^{-1}$인 길이 $k$인 열의 곱, 곧 $\bigl((1 - X)^{-1}\bigr)^k = (1 - X)^{-k}$이다(곱의 거듭제곱의 정의와 (8)). (1)과 [[coefficients-of-powers-of-geometric-series|(1 − cX)⁻ᵏ 의 계수]]의 (2)에 의해 $|W(n)| = C(n + k - 1, k - 1)$이다. 이때 $W(n)$은 중복집합의 개수 (별과 막대)의 진술의 $\mathcal{X}(k, n)$과 같은 집합이고, 같은 항목의 (1)의 개수와 맞는다.
:::

## 예시와 반례

:::example[면이 1, 2, 3 인 주사위 셋]
면에 $1, 2, 3$이 적힌 주사위 세 개를 차례로 던져 눈의 합이 $6$이 되는 경우를 셉시다. $S_1 = S_2 = S_3 = \{1, 2, 3\}$이고 (2)의 (iii)에 의해 각 지시 급수는 $X + X^2 + X^3$입니다. 곱을 계산하면
$$
\begin{aligned}
&(X + X^2 + X^3)^2 \\
&\quad = X^2 + 2X^3 + 3X^4 + 2X^5 + X^6
\end{aligned}
$$
이고, 여기에 $X + X^2 + X^3$을 곱한 급수의 $6$차 계수는 $2 + 3 + 2 = 7$입니다. (1)에 의해 경우의 수는 $7$이고, 실제로 $(1, 2, 3)$을 늘어놓은 $6$가지와 $(2, 2, 2)$입니다.
:::

:::example[한 변수는 많아야 1]
$x_1 + x_2 = n$이고 $x_1 \in \{0, 1\}$, $x_2 \ge 0$인 해를 셉시다. (2)의 (i), (iii)에 의해 지시 급수의 곱은 $(1 + X)(1 - X)^{-1}$입니다. [[generating-function|수열의 생성함수]]의 확인 질문 '$(1 - X)A = 1 + X$인 $\mathbb{Z}$의 수열 $a$는 무엇인가?'에서 이 급수의 계수가 $1, 2, 2, 2, \dots$임을 보았으므로, $n = 0$이면 해가 $1$개, $n \ge 1$이면 $2$개입니다. 실제로 $n \ge 1$이면 해는 $(0, n)$과 $(1, n - 1)$입니다.
:::

:::counterexample[순서를 따지지 않는 세기]
면이 $1, 2, 3$인 주사위 둘의 눈의 합이 $4$인 경우는 (1)에 의해 $(X + X^2 + X^3)^2$의 $4$차 계수 $3$, 곧 $(1, 3)$, $(2, 2)$, $(3, 1)$입니다. 두 주사위를 구별하지 않고 눈의 모음만 세면 $\{1, 3\}$과 $\{2, 2\}$의 $2$가지입니다. (1)이 세는 것은 순서가 있는 열이므로, 순서를 무시한 개수는 곱의 계수가 아닐 수 있습니다.
:::

## 확인 질문

:::check[$x_1 \ge 1$, $x_2 \ge 1$이고 $x_1 + x_2 = n$인 정수해는 몇 개인가?]
(2)의 (ii)에 의해 지시 급수는 둘 다 $X(1 - X)^{-1}$이고, 곱은 $X^2(1 - X)^{-2}$입니다. [[coefficients-of-powers-of-geometric-series|(1 − cX)⁻ᵏ 의 계수]]의 (2)에 의해 $(1 - X)^{-2}$의 $m$차 계수는 $m + 1$이므로, 생성함수의 (4)에 의해 답은 $n \le 1$이면 $0$개, $n \ge 2$이면 $(n - 2) + 1 = n - 1$개입니다. 예를 들어 $n = 4$이면 $(1, 3)$, $(2, 2)$, $(3, 1)$의 $3$개입니다.
:::

:::check[$k = 0$이면 (1)은 무엇을 말하는가?]
변수가 없으면 열은 빈 열 하나뿐이고 그 합은 $0$이므로, 해는 $n = 0$일 때 $1$개, $n \ge 1$일 때 $0$개입니다. 빈 곱은 $1$이고 그 계수도 $0$차에서 $1$, 나머지에서 $0$이므로 (1)과 맞습니다.
:::
