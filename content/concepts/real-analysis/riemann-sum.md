---
title: 리만 합
title_en: Riemann Sum
aliases: [표본점, 표본점 함수, 왼쪽 끝 표본점, 오른쪽 끝 표본점, 가운데 표본점, Riemann sum, sample point, sample-point function]
kind: definition
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: "[a, b] 의 분할 P 의 작은 구간마다 점을 하나씩 정한 표본점 함수 c 에 대해, 그 점에서의 함숫값과 작은 구간의 길이를 곱해 더한 수를 리만 합 R(P, c, f) 라 한다. 양 끝점과 가운데점의 표본점 함수, 표본점 하나만 바꾸었을 때의 차, 다르부 하합과 상합 사이에 있다는 것, 함수에 대한 선형성과 부등식, 상수함수와 단조함수의 리만 합, 더 큰 정의역의 함수를 함께 진술한다."
requires: [set, function, finite-set, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, upper-bound-and-supremum, real-valued-function, bounded-function, interval, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, partition-of-an-interval, darboux-sums, riemann-integral, derivative-and-monotonicity, monotone-implies-integrable, dirichlet-function]
sources:
  - ref: trench-real-analysis
    loc: "3.1 Definition of the Integral, 절 첫머리의 리만 합 문단과 Definition 3.1.1, Example 3.1.1, 3.1.2 (trench_real_analysis.tex:8638–8760); 같은 절 소절 The Integral as the Area Under a Curve, Theorem 3.1.2 의 증명 (tex:8853–8913); 소절 Upper and Lower Integrals, Theorem 3.1.4 의 증명 첫 문단 (tex:9000–9013), Example 3.1.5 (tex:9037–9061), Example 3.1.7 (tex:9152–9206); 연습문제 3.1.8 (tex:9324–9338); 3.3 Properties of the Integral, Theorem 3.3.1 의 증명 (tex:9981–9993); 3.4 Improper Integrals, Example 3.4.2 (tex:11171–11200)"
    checked: original
    note: "출처(tex:8638–8653)는 분할 P = {x_0, …, x_n} 과 x_{j−1} ≤ c_j ≤ x_j 인 점들로 만든 합 σ = Σ f(c_j)(x_j − x_{j−1}) 를 'Riemann sum of f over the partition P' 라 하고, 같은 문단에서 c_j 를 '[x_j, x_{j−1}]' 에서 마음대로 고를 수 있으므로 한 분할 위의 리만 합이 무한히 많다고 적는다. '[x_j, x_{j−1}]' 은 앞의 조건 x_{j−1} ≤ c_j ≤ x_j 로 보아 [x_{j−1}, x_j] 의 오식이다. 출처는 점들에 이름을 붙이지 않고 합을 σ 로 쓴다. 이 항목은 점들을 함수 c : {1, …, n} → ℝ 로 묶어 '표본점 함수'라 부르고 합을 R(P, c, f) 로 쓴다(출처에서 'sample', 'tagged', 'left endpoint', 'right endpoint' 0건, 'midpoint' 3건 가운데 3장의 것은 Example 3.1.2(tex:8715)의 작은 구간의 가운데점 하나). 출처는 f 가 유계일 것을 요구하지 않고 리만 합을 정의하며, 이 항목도 그렇다. (2)는 출처 Theorem 3.1.2 의 증명(tex:8894–8912)이 한 점만 바꾼 c′_j 로 σ′ 을 만들고 |σ − σ′| = |f(c) − f(c_i)|(x_i − x_{i−1}) 를 얻는 것을 진술로 올렸다. (3)은 출처 Theorem 3.1.4 의 증명 첫 문단(tex:9000–9013)의 'Since f(c_j) ≤ M_j, it follows that σ ≤ S(P)' 와 그 하합판이다. (4)의 (i)에서 g 의 몫은 출처 3.3절 Theorem 3.3.1 의 증명 첫 식(tex:9981–9993, σ_{f+g} = σ_f + σ_g)과 같다. (5)는 출처 Example 3.1.1(tex:8685–8706, 값이 1 인 상수함수의 리만 합은 언제나 b − a)을 값이 k 인 상수함수로 넓힌 것이다. (6)은 출처 연습문제 3.1.8(tex:9324–9338)의 (b)(s(P), S(P) 가 리만 합이 되는 다른 함수류를 들라)에 대한 한 답이고, 단조증가 함수의 m_j, M_j 가 양 끝점의 값이라는 것은 출처 Example 3.1.7(tex:9157–9160)에 f(x) = x 로 나온다. 반례 '유계가 아닌 함수의 리만 합'의 함수는 출처 3.4절 Example 3.4.2(tex:11171–11200)의 (1 − x)^{−p} 에서 p = 1 로 둔 것과 [0, 1) 위에서 같고, 표본점 하나를 옮겨 리만 합을 키우는 것은 출처 Theorem 3.1.2 의 증명과 같은 발상이다. 확인 질문 '분할 $P$의 표본점 함수가 하나뿐일 수 있는가?'는 위 문단의 '무한히 많다'와 같은 내용을 묻는다. 확인 질문 '$[0, 1]$ 위의 디리클레 함수와 분할 $\\{0, 1/2, 1\\}$에서 리만 합이 가질 수 있는 값은?'의 함수는 출처 Example 3.1.5(tex:9037–9061)가 다르부 합을 계산하는 함수와 같다."
  - ref: lebl-basic-analysis
    loc: Introduction (p.5); 5.1절(5.1.1 소절) Example 5.1.4 (p.183); 5.1절(5.1.4 소절) 연습문제 5.1.7 (p.189), 연습문제 5.1.11, 5.1.13 (p.189–190)
    checked: original
    note: "출처 연습문제 5.1.7(p.189)은 적분가능한 f 와 ε 에 대해, c_k ∈ [x_{k−1}, x_k] 인 모든 수의 모임 {c_1, …, c_n} 에서 |∫ f − Σ f(c_k)Δx_k| < ε 이 되는 분할이 있음을 보이라는 물음이고, 연습문제 5.1.13(p.190)은 같은 꼴의 합으로 정한 적분이 다르부 적분과 같음을 보이라며 그것을 'the standard definition of Riemann integral, which you have most likely seen in calculus' 라 부른다. 출처는 이 합에 '리만 합'이라는 이름을 붙이지 않고(검색어 'Riemann sum' 0건), Introduction(p.5)에서 리만 적분을 tagged partition 이 아니라 다르부 합으로 정의한다고 적는다. 출처 연습문제 5.1.11(p.189)의 R_n = (1/n)Σ_{i=1}^n f(i/n) 는 [0, 1] 의 균등 분할의 오른쪽 끝 표본점 함수에 대한 리만 합이다. 확인 질문 '$[0, 1]$ 위의 디리클레 함수와 분할 $\\{0, 1/2, 1\\}$에서 리만 합이 가질 수 있는 값은?'의 함수는 출처 Example 5.1.4(p.183)가 모든 분할에서 m_i = 0, M_i = 1 을 계산하는 디리클레 함수와 같다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 표본점 고르기를 한 좌표씩 바꾸는 귀납으로 바꿨고 Trench Lemma 3.2.4 의 δ 를 고쳐 썼다"
added: 2026-11-29
---

:::statement
$[a, b]$의 분할과 그 점 $x_0, \dots, x_n$, $i$번째 작은 구간 $[x_{i-1}, x_i]$, 길이 $\Delta x_i$는 [[partition-of-an-interval]]의 것이고, 다르부 합 $L(P, f)$, $U(P, f)$와 $m_i$, $M_i$는 [[darboux-sums]]의 것이다. 집합 $\{1, \dots, n\}$은 [[finite-set]]의 것이고, 유한 합과 범위에서만 정해진 항의 합은 [[finite-sum-of-reals]]의 것이며, 실함수, 상수함수, 합, 상수배, 제한은 [[real-valued-function]]의 것이고, 단조증가와 단조감소는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수이고, $P$는 점이 $x_0, \dots, x_n$인 $[a, b]$의 분할이다.

**표본점 함수.** 함수 $c : \{1, \dots, n\} \to \mathbb{R}$가 $P$의 **표본점 함수**(sample-point function)인 것은 정확히 $1 \le i \le n$인 모든 정수 $i$에서 $x_{i-1} \le c(i) \le x_i$일 때이다. 이때 $c(i)$를 $c_i$로 쓰고 $c$의 $i$번째 **표본점**(sample point)이라 한다. 곧 $c_i$는 $P$의 $i$번째 작은 구간의 점이다. 이 글자 $c$는 [[darboux-sums]]의 (1)의 실수 $c$나 그 (4)의 구간의 끝 $c$와 관계가 없다.

**리만 합.** $f : [a, b] \to \mathbb{R}$와 $P$의 표본점 함수 $c$에 대하여, $1 \le i \le n$에서만 정해진 항의 합
$$
R(P, c, f) = \sum_{i=1}^{n} f(c_i)\,\Delta x_i
$$
를 $f$의 $P$와 $c$에 대한 **리만 합**(Riemann sum)이라 한다. $f$가 유계일 필요는 없다. 실수 $t$ 가운데 "$t = R(P, c, f)$인 $P$의 표본점 함수 $c$가 있다"를 만족하는 것 전체의 집합을 $\{R(P, c, f) : c\text{는 } P\text{의 표본점 함수}\}$로 쓰고, $f$의 $P$ 위의 리만 합 전체의 집합이라 한다.

다음이 성립한다.

1. (양 끝점과 가운데점) $1 \le i \le n$인 정수 $i$마다 $c_i = x_{i-1}$로 정한 함수, $c_i = x_i$로 정한 함수, $c_i = (x_{i-1} + x_i)/2$로 정한 함수는 모두 $P$의 표본점 함수이다. 이것들을 차례로 $P$의 **왼쪽 끝 표본점 함수**, **오른쪽 끝 표본점 함수**, **가운데 표본점 함수**라 한다. $f : [a, b] \to \mathbb{R}$의 왼쪽 끝과 오른쪽 끝 표본점 함수에 대한 리만 합은 각각 $\sum_{i=1}^{n} f(x_{i-1})\Delta x_i$와 $\sum_{i=1}^{n} f(x_i)\Delta x_i$이다. 특히 $P$ 위의 리만 합 전체의 집합은 공집합이 아니다.
2. (표본점 하나 바꾸기) $c$를 $P$의 표본점 함수, $j$를 $1 \le j \le n$인 정수, $t$를 $x_{j-1} \le t \le x_j$인 실수라 하자. $i = j$이면 $c'_i = t$, $i \ne j$이면 $c'_i = c_i$로 정한 함수 $c' : \{1, \dots, n\} \to \mathbb{R}$는 $P$의 표본점 함수이고, 모든 $f : [a, b] \to \mathbb{R}$에서
   $$
   \begin{aligned}
   &R(P, c', f) - R(P, c, f) \\
   &\quad = \bigl(f(t) - f(c_j)\bigr)\Delta x_j
   \end{aligned}
   $$
   이다. 이 $c'$을 "$c$의 $j$번째 표본점을 $t$로 바꾼 표본점 함수"라 한다.
3. (다르부 합 사이) $f : [a, b] \to \mathbb{R}$가 유계이면 $P$의 모든 표본점 함수 $c$에서
   $$
   L(P, f) \le R(P, c, f) \le U(P, f)
   $$
   이다. 따라서 $P$ 위의 리만 합 전체의 집합은 유계이다.
4. (함수에 대한 선형성과 부등식) $f, g : [a, b] \to \mathbb{R}$, 실수 $\alpha$, $P$의 표본점 함수 $c$에 대하여 다음이 성립한다.
   - (i) $R(P, c, \alpha f + g) = \alpha R(P, c, f) + R(P, c, g)$이다.
   - (ii) $[a, b]$의 모든 $x$에서 $f(x) \le g(x)$이면 $R(P, c, f) \le R(P, c, g)$이다.
   - (iii) 실수 $B$가 $[a, b]$의 모든 $x$에서 $|f(x)| \le B$를 만족하면 $|R(P, c, f)| \le B(b - a)$이다.
5. (상수함수) $f : [a, b] \to \mathbb{R}$가 값이 $k$인 상수함수이면 $P$의 모든 표본점 함수 $c$에서 $R(P, c, f) = k(b - a)$이다.
6. (단조함수) $f : [a, b] \to \mathbb{R}$가 단조증가이면 왼쪽 끝 표본점 함수에 대한 리만 합은 $L(P, f)$이고 오른쪽 끝 표본점 함수에 대한 리만 합은 $U(P, f)$이다. $f$가 단조감소이면 왼쪽 끝 표본점 함수에 대한 리만 합은 $U(P, f)$이고 오른쪽 끝 표본점 함수에 대한 리만 합은 $L(P, f)$이다.
7. (더 큰 정의역) $[a, b] \subseteq S \subseteq \mathbb{R}$이고 $h : S \to \mathbb{R}$이면, $P$의 표본점 함수 $c$에 대한 $R(P, c, h)$는 $R(P, c, h|_{[a, b]})$를 뜻한다고 약속한다. 모든 $i$에서 $c_i \in [a, b]$이므로 이 수는 $\sum_{i=1}^{n} h(c_i)\Delta x_i$와 같다. 이것은 [[darboux-sums]]의 (8)과 [[riemann-integral]]의 (4)의 약속과 같은 꼴이다.
:::

:::english
Partitions of $[a, b]$, their points $x_0, \dots, x_n$, the $i$-th subinterval $[x_{i-1}, x_i]$, and its length $\Delta x_i$ are those of the entry on partitions of an interval, and the Darboux sums $L(P, f)$, $U(P, f)$ and $m_i$, $M_i$ are those of the entry on Darboux sums. The set $\{1, \dots, n\}$ is that of the entry on finite sets; finite sums and sums of terms defined only on a range are those of the entry on finite sums of reals; real-valued functions, constant functions, sums, scalar multiples, and restrictions are those of the entry on real-valued functions; and monotone increasing and decreasing are those of the entry on derivatives and monotonicity. Below, $a$ and $b$ are real numbers with $a < b$, and $P$ is a partition of $[a, b]$ with points $x_0, \dots, x_n$.

**Sample-point function.** A function $c : \{1, \dots, n\} \to \mathbb{R}$ is a **sample-point function** of $P$ exactly when $x_{i-1} \le c(i) \le x_i$ for every integer $i$ with $1 \le i \le n$. We then write $c_i$ for $c(i)$ and call it the $i$-th **sample point** of $c$; that is, $c_i$ is a point of the $i$-th subinterval of $P$. This letter $c$ has nothing to do with the real number $c$ in (1) of the entry on Darboux sums or the endpoint $c$ of an interval in its (4).

**Riemann sum.** For $f : [a, b] \to \mathbb{R}$ and a sample-point function $c$ of $P$, the sum of terms defined only for $1 \le i \le n$
$$
R(P, c, f) = \sum_{i=1}^{n} f(c_i)\,\Delta x_i
$$
is called the **Riemann sum** of $f$ for $P$ and $c$. The function $f$ need not be bounded. The set of all real numbers $t$ such that "there is a sample-point function $c$ of $P$ with $t = R(P, c, f)$" is written $\{R(P, c, f) : c \text{ a sample-point function of } P\}$ and called the set of all Riemann sums of $f$ over $P$.

The following hold.

1. (Endpoints and midpoints) The functions defined, for each integer $i$ with $1 \le i \le n$, by $c_i = x_{i-1}$, by $c_i = x_i$, and by $c_i = (x_{i-1} + x_i)/2$ are all sample-point functions of $P$. They are called, in this order, the **left-endpoint**, **right-endpoint**, and **midpoint sample-point functions** of $P$. For $f : [a, b] \to \mathbb{R}$, the Riemann sums for the left-endpoint and right-endpoint sample-point functions are $\sum_{i=1}^{n} f(x_{i-1})\Delta x_i$ and $\sum_{i=1}^{n} f(x_i)\Delta x_i$, respectively. In particular, the set of all Riemann sums over $P$ is nonempty.
2. (Changing one sample point) Let $c$ be a sample-point function of $P$, $j$ an integer with $1 \le j \le n$, and $t$ a real number with $x_{j-1} \le t \le x_j$. The function $c' : \{1, \dots, n\} \to \mathbb{R}$ defined by $c'_i = t$ if $i = j$ and $c'_i = c_i$ if $i \ne j$ is a sample-point function of $P$, and for every $f : [a, b] \to \mathbb{R}$
   $$
   \begin{aligned}
   &R(P, c', f) - R(P, c, f) \\
   &\quad = \bigl(f(t) - f(c_j)\bigr)\Delta x_j .
   \end{aligned}
   $$
   This $c'$ is called "the sample-point function obtained from $c$ by replacing its $j$-th sample point by $t$".
3. (Between the Darboux sums) If $f : [a, b] \to \mathbb{R}$ is bounded, then for every sample-point function $c$ of $P$
   $$
   L(P, f) \le R(P, c, f) \le U(P, f) .
   $$
   Hence the set of all Riemann sums over $P$ is bounded.
4. (Linearity and inequalities in the function) For $f, g : [a, b] \to \mathbb{R}$, a real number $\alpha$, and a sample-point function $c$ of $P$:
   - (i) $R(P, c, \alpha f + g) = \alpha R(P, c, f) + R(P, c, g)$.
   - (ii) If $f(x) \le g(x)$ for all $x$ in $[a, b]$, then $R(P, c, f) \le R(P, c, g)$.
   - (iii) If a real number $B$ satisfies $|f(x)| \le B$ for all $x$ in $[a, b]$, then $|R(P, c, f)| \le B(b - a)$.
5. (Constant functions) If $f : [a, b] \to \mathbb{R}$ is the constant function with value $k$, then $R(P, c, f) = k(b - a)$ for every sample-point function $c$ of $P$.
6. (Monotone functions) If $f : [a, b] \to \mathbb{R}$ is monotone increasing, then the Riemann sum for the left-endpoint sample-point function is $L(P, f)$ and that for the right-endpoint sample-point function is $U(P, f)$. If $f$ is monotone decreasing, then the Riemann sum for the left-endpoint sample-point function is $U(P, f)$ and that for the right-endpoint sample-point function is $L(P, f)$.
7. (Larger domain) If $[a, b] \subseteq S \subseteq \mathbb{R}$ and $h : S \to \mathbb{R}$, then for a sample-point function $c$ of $P$ we agree that $R(P, c, h)$ means $R(P, c, h|_{[a, b]})$. Since $c_i \in [a, b]$ for every $i$, this number equals $\sum_{i=1}^{n} h(c_i)\Delta x_i$. This has the same form as the conventions in (8) of the entry on Darboux sums and (4) of the entry on the Riemann integral.
:::

## 직관

넓은 밭의 수확량을 어림한다고 해 봅시다. 밭을 여러 구역으로 나누고, 구역마다 한 곳에서만 단위 넓이당 수확량을 재어 그 구역의 넓이를 곱한 뒤 모두 더합니다. 구역이 분할의 작은 구간, 잰 곳이 표본점 $c_i$, 잰 값이 $f(c_i)$, 구역의 넓이가 $\Delta x_i$이고, 더한 수가 리만 합입니다. 어디서 재느냐에 따라 어림값이 달라질 수 있으므로 리만 합은 분할만이 아니라 표본점 함수에도 따라 정해집니다.

다르부 합은 구역마다 값의 하한이나 상한을 쓰는 어림이었습니다. 표본점에서 잰 값은 그 구역의 하한과 상한 사이에 있으므로, $f$가 유계이면 리만 합은 하합과 상합 사이에 있습니다((3)). 단조증가인 함수에서는 구역의 왼쪽 끝 값이 하한이고 오른쪽 끝 값이 상한이어서, 끝점을 표본점으로 잡은 리만 합이 바로 다르부 합입니다((6)). 다르부 합과 달리 리만 합은 $f$가 유계가 아니어도 정의되는데, 이때는 하합과 상합이 없으므로 (3)과 같은 비교가 없습니다.

## 증명

:::idea
모두 정의를 풀어 유한 합의 성질을 쓰는 계산이다. (2)는 합을 $j$번째 항의 앞과 뒤에서 쪼개고, (3)과 (6)은 작은 구간마다 함숫값을 하한·상한과 비교한다.
:::

:::hint
(2): $\sum_{i=1}^{n} = \sum_{i=1}^{j-1} + (j\text{번째 항}) + \sum_{i=j+1}^{n}$으로 쪼개면 앞뒤의 합은 $c$와 $c'$에서 같다.
:::

:::hint
(4)의 (iii): $|f(c_i)\Delta x_i| = |f(c_i)|\,\Delta x_i \le B\Delta x_i$이고 길이의 합은 $b - a$이다.
:::

:::proof
실수의 계산은 [[real-number-arithmetic]]의 (K1)–(K12)로, 순서는 [[real-order-axioms]]와 [[order-properties-of-reals]]로 다루며, 그 (10)에 의해 정수 사이의 부등식도 실수의 부등식으로 읽는다. 정수는 [[real-number-arithmetic]]의 (K7)에 의해 실수로 보므로 $\{1, \dots, n\}$은 $\mathbb{R}$의 부분집합이고, 그 위의 함수를 [[real-valued-function]]의 (1)로 정할 수 있다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)–(Z7)로 다룬다. "분할 ($k$)", "다르부 ($k$)", "유한 합 ($k$)", "쪼개기 ($k$)", "선형성 ($k$)"은 각각 [[partition-of-an-interval]], [[darboux-sums]], [[finite-sum-of-reals]], [[splitting-and-shifting-finite-sums]], [[linearity-and-order-of-finite-sums]]의 번호이다. 이 증명의 유한 합은 모두 $1 \le i \le n$에서 정해진 항의 합이고, 선형성 (8)에 의해 유한 합 (2)–(4), 쪼개기 (1), 선형성 (1)–(7)을 그대로 쓴다. 분할 (2)에 의해 모든 $i$에서 $x_{i-1} < x_i$이고 $\Delta x_i > 0$이다.

**1의 증명.** $1 \le i \le n$이면 분할 (2)와 [[order-properties-of-reals]]의 (1)의 (iv)에 의해 $x_{i-1} \le x_{i-1} \le x_i$이고 $x_{i-1} \le x_i \le x_i$이며, 그 (8)에 의해 $x_{i-1} < (x_{i-1} + x_i)/2 < x_i$이다. 따라서 세 함수는 모두 표본점 함수의 조건을 만족한다. 왼쪽 끝 표본점 함수에서는 $f(c_i) = f(x_{i-1})$이므로 리만 합은 $\sum_{i=1}^{n} f(x_{i-1})\Delta x_i$이고, 오른쪽 끝에서도 같다. 표본점 함수가 있으므로 그 리만 합은 리만 합 전체의 집합의 원소이고, 이 집합은 공집합이 아니다.

**2의 증명.** 정수 $i$는 [[well-ordering-principle]]의 (Z5)에 의해 $i = j$와 $i \ne j$ 가운데 정확히 하나를 만족하므로 $c'$은 [[real-valued-function]]의 (1)로 정해진다. $c'_j = t$는 가정에 의해 $j$번째 작은 구간의 점이고, $i \ne j$이면 $c'_i = c_i$는 $c$가 표본점 함수이므로 $i$번째 작은 구간의 점이다. 따라서 $c'$은 $P$의 표본점 함수이다.

$1 \le j \le n$이므로 $0 \le j - 1 \le n - 1$이고, 쪼개기 (1)을 두 번과 유한 합 (2)를 쓰면 어떤 표본점 함수 $e$에서도
$$
\begin{aligned}
R(P, e, f) &= \sum_{i=1}^{j-1} f(e_i)\Delta x_i \\
&\quad + f(e_j)\Delta x_j \\
&\quad + \sum_{i=j+1}^{n} f(e_i)\Delta x_i
\end{aligned}
$$
이다. $1 \le i \le j - 1$이거나 $j + 1 \le i \le n$이면 $i \ne j$이므로 $c'_i = c_i$이고, 유한 합 (4)에 의해 첫째 합과 셋째 합은 $e = c$일 때와 $e = c'$일 때 같다. 두 식을 빼면 $R(P, c', f) - R(P, c, f) = f(t)\Delta x_j - f(c_j)\Delta x_j = (f(t) - f(c_j))\Delta x_j$이다(K 법칙의 분배법칙).

**3의 증명.** 다르부 (1)에 의해 $1 \le i \le n$이면 $x_{i-1} \le c_i \le x_i$에서 $m_i \le f(c_i) \le M_i$이다. $\Delta x_i > 0$이므로 [[order-properties-of-reals]]의 (4)의 (iii)에 의해 $m_i\Delta x_i \le f(c_i)\Delta x_i \le M_i\Delta x_i$이고, 선형성 (3)에 의해 항마다의 부등식을 더하면 $L(P, f) \le R(P, c, f) \le U(P, f)$이다. 따라서 $L(P, f)$는 리만 합 전체의 집합의 하계이고 $U(P, f)$는 상계이므로, [[upper-bound-and-supremum]]의 정의에 의해 이 집합은 유계이다.

**4의 증명.** (i) [[real-valued-function]]의 (4)에 의해 $(\alpha f + g)(c_i) = \alpha f(c_i) + g(c_i)$이므로 분배법칙과 곱셈의 결합법칙으로 $(\alpha f + g)(c_i)\Delta x_i = \alpha\bigl(f(c_i)\Delta x_i\bigr) + g(c_i)\Delta x_i$이다. 선형성 (1)에 의해 $R(P, c, \alpha f + g) = \alpha R(P, c, f) + R(P, c, g)$이다.

(ii) 모든 $i$에서 $f(c_i) \le g(c_i)$이고 $\Delta x_i > 0$이므로 [[order-properties-of-reals]]의 (4)의 (iii)에 의해 $f(c_i)\Delta x_i \le g(c_i)\Delta x_i$이고, 선형성 (3)에 의해 $R(P, c, f) \le R(P, c, g)$이다.

(iii) [[absolute-value]]의 (4)와 (1)에 의해 $|f(c_i)\Delta x_i| = |f(c_i)|\,|\Delta x_i| = |f(c_i)|\,\Delta x_i$이고, $|f(c_i)| \le B$와 $\Delta x_i > 0$에서 이 값은 $B\Delta x_i$ 이하이다. 선형성 (5), (3), (1)과 분할 (7)에 의해
$$
\begin{aligned}
|R(P, c, f)| &\le \sum_{i=1}^{n} |f(c_i)|\,\Delta x_i \\
&\le \sum_{i=1}^{n} B\Delta x_i = B(b - a)
\end{aligned}
$$
이다.

**5의 증명.** 모든 $i$에서 $f(c_i) = k$이므로 선형성 (1)과 분할 (7)에 의해 $R(P, c, f) = \sum_{i=1}^{n} k\Delta x_i = k \sum_{i=1}^{n} \Delta x_i = k(b - a)$이다.

**6의 증명.** [[monotone-implies-integrable]]의 (1)에 의해 단조함수 $f$는 유계이므로 다르부 합이 정의된다. 그 (2)에 의해, $f$가 단조증가이면 모든 $i$에서 $m_i = f(x_{i-1})$이고 $M_i = f(x_i)$이다. 따라서 (1)에 의해 왼쪽 끝 표본점 함수의 리만 합은 $\sum_{i=1}^{n} f(x_{i-1})\Delta x_i = \sum_{i=1}^{n} m_i\Delta x_i = L(P, f)$이고, 오른쪽 끝 표본점 함수의 리만 합은 $\sum_{i=1}^{n} f(x_i)\Delta x_i = \sum_{i=1}^{n} M_i\Delta x_i = U(P, f)$이다(유한 합 (4)). $f$가 단조감소이면 그 (2)에 의해 $m_i = f(x_i)$이고 $M_i = f(x_{i-1})$이므로, 같은 계산에서 왼쪽 끝의 리만 합은 $\sum_{i=1}^{n} M_i\Delta x_i = U(P, f)$, 오른쪽 끝의 리만 합은 $\sum_{i=1}^{n} m_i\Delta x_i = L(P, f)$이다.

**7의 증명.** 분할 (2)에 의해 $i$번째 작은 구간은 $[a, b]$의 부분집합이므로 $c_i \in [a, b]$이고, [[real-valued-function]]의 (6)에 의해 $h|_{[a, b]}(c_i) = h(c_i)$이다. 유한 합 (4)에 의해 $R(P, c, h|_{[a, b]}) = \sum_{i=1}^{n} h(c_i)\Delta x_i$이다. $\blacksquare$
:::

## 예시와 반례

:::example[이차함수의 세 리만 합]
$[0, 3]$ 위의 $f(x) = x(3 - x)$와 분할 $P = \{0, 1, 3\}$을 봅시다. 점은 $x_0 = 0$, $x_1 = 1$, $x_2 = 3$이고 길이는 $\Delta x_1 = 1$, $\Delta x_2 = 2$입니다. 세 표본점 함수의 리만 합은 다음과 같습니다.

- 왼쪽 끝($c_1 = 0$, $c_2 = 1$): $f(0) \cdot 1 + f(1) \cdot 2 = 0 + 2 \cdot 2 = 4$.
- 오른쪽 끝($c_1 = 1$, $c_2 = 3$): $f(1) \cdot 1 + f(3) \cdot 2 = 2 + 0 = 2$.
- 가운데($c_1 = 1/2$, $c_2 = 2$): $f(1/2) \cdot 1 + f(2) \cdot 2 = 5/4 + 4 = 21/4$.

다르부 합과 비교해 봅시다. $f(x) = 9/4 - (x - 3/2)^2$이므로 $[0, 3]$의 모든 $x$에서 $f(x) \le 9/4$이고 등호는 $x = 3/2$에서입니다. 첫째 작은 구간 $[0, 1]$에서는 $0 \le x \le 1$이면 $0 \le x(3 - x)$이고, $f(1) - f(x) = (1 - x)(2 - x) \ge 0$이므로 $m_1 = f(0) = 0$, $M_1 = f(1) = 2$입니다. 둘째 작은 구간 $[1, 3]$에서는 $0 \le f(x)$, $f(3) = 0$이고 $3/2 \in [1, 3]$이므로 $m_2 = 0$, $M_2 = 9/4$입니다. 그래서 $L(P, f) = 0$, $U(P, f) = 2 + 9/2 = 13/2$이고, 세 리만 합 $4$, $2$, $21/4$는 모두 (3)대로 $0$과 $13/2$ 사이에 있습니다. 둘째 작은 구간의 표본점을 $3/2$로 바꾸면 (2)에 의해 오른쪽 끝의 리만 합이 $(9/4 - 0) \cdot 2 = 9/2$만큼 커져 $13/2$, 곧 상합이 됩니다.
:::

:::counterexample[유계가 아닌 함수의 리만 합]
$[0, 1]$ 위에서 $x < 1$이면 $g(x) = 1/(1 - x)$, $g(1) = 0$인 함수 $g$와 분할 $P = \{0, 1/2, 1\}$을 봅시다. $g$는 유계가 아니어서 다르부 합이 없지만 리만 합은 정의됩니다. 오른쪽 끝 표본점 함수($c_1 = 1/2$, $c_2 = 1$)의 리만 합은 $g(1/2) \cdot (1/2) + g(1) \cdot (1/2) = 2 \cdot (1/2) + 0 = 1$입니다.

$2$ 이상의 자연수 $N$마다 $t = 1 - 1/N$은 $1/2 \le t < 1$이므로 둘째 작은 구간 $[1/2, 1]$의 점이고 $g(t) = N$입니다. 둘째 표본점을 $t$로 바꾸면 (2)에 의해 리만 합은 $1 + (N - 0) \cdot (1/2) = 1 + N/2$가 됩니다. 그래서 이 분할 위의 리만 합 전체의 집합은 위로 유계가 아니고, (3)처럼 리만 합을 위에서 누르는 상합이 없습니다.
:::

## 확인 질문

:::check[$[0, 1]$ 위의 디리클레 함수와 분할 $\{0, 1/2, 1\}$에서 리만 합이 가질 수 있는 값은?]
$0$, $1/2$, $1$의 세 값입니다. 두 작은 구간의 길이가 모두 $1/2$이고 디리클레 함수의 값은 $0$이나 $1$이므로, 리만 합은 표본점 가운데 유리수인 것의 개수에 $1/2$을 곱한 수입니다. [[dirichlet-function|디리클레 함수]]의 (2)에 의해 두 작은 구간에는 모두 유리수와 무리수가 있으므로, 유리수인 표본점이 $0$개, $1$개, $2$개인 표본점 함수가 모두 있습니다.
:::

:::check[분할 $P$의 표본점 함수가 하나뿐일 수 있는가?]
그럴 수 없습니다. 분할 $P$의 첫째 작은 구간은 $x_0 < x_1$이므로 서로 다른 두 점 $x_0$, $x_1$을 가집니다. 왼쪽 끝 표본점 함수와 그 첫째 표본점을 $x_1$로 바꾼 표본점 함수((2))는 $1$에서의 값이 달라 서로 다른 함수입니다.
:::
