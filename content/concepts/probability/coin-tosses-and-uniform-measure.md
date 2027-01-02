---
title: 무한 번의 동전 던지기와 고른 확률변수
title_en: "Infinite Coin Tossing and Uniform Random Variables"
aliases: ["공정한 동전의 무한열", "단위구간에서 고른 확률변수", "이진 숫자와 동전 던지기", "조건 (L)과 같은 말", "infinite coin tossing", "uniform random variable", "binary digits and coin tosses"]
kind: theorem
field: probability
msc: ["60A10", "28A12", "60G50"]
level: grad
summary: "공정한 동전을 무한히 던진 결과를 이진 숫자로 읽으면 단위구간에서 고른 확률변수가 되고, 거꾸로 고른 확률변수의 이진 숫자는 공정한 동전의 열이 된다. 이런 확률공간이 있다는 것, ℝ 의 보렐 집합에 길이를 주는 측도가 있다는 것, 조건 (L)이 서로 같은 말임을 선택함수 없이 증명한다."
requires: [probability-space, independence-of-sigma-algebras, measure-extension-theorem, probability-on-infinite-sequences, null-set-of-reals, lebesgue-integrable-function, geometric-series, operations-on-measurable-functions, n-and-z-have-equal-cardinality, measure-examples, measurable-function, pi-lambda-theorem, step-function, termwise-integration-of-series-for-a-measure, no-infinite-independent-family-on-discrete-space]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "1.3.1절 (p.4), 1.3.2절 Infinite sequence of coin tosses (p.4–6)"
    checked: original
    note: "1.3.1절은 (0, 1)에서 수 하나를 고르게 고르는 모형을 열린구간에 길이를 주는 확률로 정한다. 출처는 동전의 무한열의 공간에서 앞 몇 번의 결과로 적히는 사건의 σ-대수를 차례로 만들고, 그 합집합이 생성한 σ-대수 위의 확률을 확장정리에 맡긴다. 이 항목은 그런 확률공간이 있다는 것을 (3)의 (b)와 (e)로 적고, 그것이 길이를 주는 측도가 있다는 것과 같은 말임을 보인다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "부록 A 4절 Example 4.5 (p.149), 부록 A 9절 Remark 9.6 (p.159), 5장 2절 Proposition 2.1 의 증명 (p.130)"
    checked: original
    note: "출처는 (ℝ, 𝓑(ℝ)) 위에 열린구간 (a, b)의 값이 b − a 인 측도가 하나뿐이라 하고 그것을 르베그 측도라 부른다. 이 항목의 (3)의 (d)가 그 측도가 있다는 조건이다. 출처는 존재를 증명 없이 쓰고, 유일성은 Remark 9.6 에서 단조족 정리로 얻는다. Proposition 2.1 의 증명은 [0, 1) 위의 르베그 측도에서 이진 전개의 숫자가 독립이고 0 과 1 을 확률 1/2 씩 갖는다는 것을 쓴다. (2)가 이 사실이다."
  - ref: sandoval-romero-measure-and-integration
    loc: "Example 4.11 (p.95)"
    checked: original
    note: "출처도 𝓑(ℝ) 를 포함하는 σ-대수 위에 각 구간에 길이를 주는 σ-유한 측도가 하나뿐이라고 적고 구성은 뒤로 미룬다. (4)에서 이 측도와 계단함수로 만든 적분을 견준다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
확률공간과 확률변수는 [[probability-space|확률공간과 확률변수]], 독립은 [[independence-of-sigma-algebras|σ-대수의 독립]]의 것이다. 조건 (L), $\mathscr{B}([0, 1))$, (L)의 측도 $\lambda$는 [[measure-extension-theorem|집합대수의 확률을 σ-대수로 확장하기]]의 것이다. $\{1, 2\}^{\mathbb{N}}$, 낱말 $u$의 기둥집합 $[u]$, 집합대수 $\mathcal{C}_{\{1, 2\}}$는 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 것이다.

**공정한 동전의 열.** 확률공간 위의 확률변수열 $(d_n)$의 모든 값이 $0$이거나 $1$이고, $(d_n)$이 독립이며, 모든 $n$에서 $P(d_n = 1) = 1/2$일 때 $(d_n)$을 **공정한 동전의 열**이라 한다.

**고른 확률변수.** 확률변수 $U$의 모든 값이 $[0, 1)$에 들고, $0 \le x \le 1$인 모든 실수 $x$에서 $P(U < x) = x$일 때 $U$가 $[0, 1)$에서 **고르다**(uniform)고 한다.

다음이 성립한다.

1. (동전에서 고른 수로) $(d_n)$이 공정한 동전의 열이라 하자. $V = \sum_{n=1}^{\infty} d_n 2^{-n}$은 모든 점에서 수렴하고 값이 $0$ 이상 $1$ 이하인 확률변수이다. $0 \le x \le 1$인 모든 실수 $x$에서 $P(V < x) = x$이고 $P(V = 1) = 0$이다. 따라서 $V < 1$이면 $U = V$, $V = 1$이면 $U = 0$으로 정한 확률변수 $U$는 $[0, 1)$에서 고르다.
2. (고른 수에서 동전으로) $U$가 $[0, 1)$에서 고르다고 하자. 자연수 $n$마다
   $$
   D_n = \bigcup_{k=1}^{2^{n-1}} \Bigl[ \frac{2k - 1}{2^n}, \frac{2k}{2^n} \Bigr)
   $$
   으로 두고, $U \in D_n$이면 $d_n = 1$, 아니면 $d_n = 0$으로 정하자. $(d_n)$은 공정한 동전의 열이고, 모든 점에서 $U = \sum_{n=1}^{\infty} d_n 2^{-n}$이다.
3. (같은 말) 다음 다섯은 서로 같은 말이다.
   - (a) (L)이 성립한다.
   - (b) 공정한 동전의 열이 있는 확률공간이 있다.
   - (c) $[0, 1)$에서 고른 확률변수가 있는 확률공간이 있다.
   - (d) $\mathscr{B}(\mathbb{R})$ 위의 측도로서, $a \le b$인 모든 실수 $a$, $b$에서 $[a, b)$에 $b - a$를 주는 것이 있다.
   - (e) 길이 $n$인 모든 낱말 $u$에서 $[u]$에 $2^{-n}$을 주는 $\mathcal{C}_{\{1, 2\}}$ 위의 확률이 $\sigma(\mathcal{C}_{\{1, 2\}})$ 위의 측도로 확장된다.

   (d)의 측도는 많아야 하나이다. 있을 때 그것을 $\lambda_{\mathbb{R}}$로 쓰면, $B \in \mathscr{B}([0, 1))$에서 $\lambda_{\mathbb{R}}(B) = \lambda(B)$이다.
4. (계단함수로 만든 적분과의 일치) (L)이 성립한다고 하자.
   - (i) $N \in \mathscr{B}(\mathbb{R})$가 [[null-set-of-reals|ℝ 의 영집합]]이면 $\lambda_{\mathbb{R}}(N) = 0$이다.
   - (ii) $f : \mathbb{R} \to \mathbb{R}$가 $\mathscr{B}(\mathbb{R})$-가측이고 [[lebesgue-integrable-function|르베그 적분가능]]하면, $f$는 $\lambda_{\mathbb{R}}$-적분가능하고 $\int f\,d\lambda_{\mathbb{R}} = \int_{\mathbb{R}} f$이다.
:::

:::english
A sequence $(d_n)$ of random variables is a **fair coin sequence** if its values are $0$ or $1$, it is independent, and $P(d_n = 1) = 1/2$ for all $n$. A random variable $U$ with values in $[0, 1)$ is **uniform** on $[0, 1)$ if $P(U < x) = x$ for $0 \le x \le 1$. Condition (L) and the measure $\lambda$ are those of the extension theorem.

1. Let $(d_n)$ be a fair coin sequence. Then $V = \sum_n d_n 2^{-n}$ converges everywhere, is a random variable with $0 \le V \le 1$, and $P(V < x) = x$ for $0 \le x \le 1$, $P(V = 1) = 0$. Hence $U$, defined as $V$ where $V < 1$ and as $0$ where $V = 1$, is uniform on $[0, 1)$.
2. Let $U$ be uniform on $[0, 1)$, let $D_n$ be the union of the intervals $[(2k - 1)/2^n, 2k/2^n)$ for $1 \le k \le 2^{n-1}$, and put $d_n = 1$ if $U \in D_n$ and $d_n = 0$ otherwise. Then $(d_n)$ is a fair coin sequence and $U = \sum_n d_n 2^{-n}$ everywhere.
3. The following are equivalent: (a) (L) holds; (b) some probability space carries a fair coin sequence; (c) some probability space carries a uniform random variable on $[0, 1)$; (d) there is a measure on $\mathscr{B}(\mathbb{R})$ giving $[a, b)$ the value $b - a$ for all real $a \le b$; (e) the probability on $\mathcal{C}_{\{1, 2\}}$ giving $[u]$ the value $2^{-n}$ for every word $u$ of length $n$ extends to a measure on $\sigma(\mathcal{C}_{\{1, 2\}})$. There is at most one measure as in (d). If it exists, it is denoted by $\lambda_{\mathbb{R}}$, and $\lambda_{\mathbb{R}}(B) = \lambda(B)$ for $B \in \mathscr{B}([0, 1))$.
4. Assume (L). (i) If $N \in \mathscr{B}(\mathbb{R})$ is a null set of reals, then $\lambda_{\mathbb{R}}(N) = 0$. (ii) If $f : \mathbb{R} \to \mathbb{R}$ is $\mathscr{B}(\mathbb{R})$-measurable and Lebesgue integrable in the sense of step functions, then $f$ is $\lambda_{\mathbb{R}}$-integrable and $\int f\,d\lambda_{\mathbb{R}} = \int_{\mathbb{R}} f$.
:::

## 직관

스무고개로 $[0, 1)$의 수를 맞힌다고 합시다. 첫 질문은 "오른쪽 절반에 있는가?"이고, 다음에는 남은 절반을 다시 반으로 나누어 묻습니다. 수를 고르게 뽑았다면 대답은 매번 반반이고, 앞의 대답은 다음 대답에 아무 실마리를 주지 않습니다. 대답을 $1$과 $0$으로 적은 것이 이진 숫자이고, 그것이 바로 공정한 동전의 열입니다.

이 놀이는 거꾸로도 됩니다. 동전을 계속 던지면서 반으로 나눈 구간 가운데 하나를 골라 가면 점 하나가 남습니다. 그래서 동전을 무한히 던지는 확률공간을 갖는 일과, 구간에 길이를 주는 측도를 갖는 일은 같은 일입니다. 어느 한쪽을 만들면 다른 쪽은 식으로 따라 나옵니다.

## 증명

:::idea
앞 $n$개의 숫자는 길이 $2^{-n}$인 구간 하나를 정한다. 앞 $n$개의 합 $S_n$의 확률은 세어서 알고, $V$는 $S_n$과 $S_n + 2^{-n}$ 사이에 있으므로 $P(V < x)$를 끼울 수 있다. 다섯 조건은 동전, 고른 수, 길이를 주는 측도 사이를 식으로 오가며 잇는다.
:::

:::hint
$0 < x \le 1$일 때 $k/2^n < x$인 $k \in \{0, \dots, 2^n - 1\}$의 개수를 $2^n$으로 나눈 값은 $x$ 이상이고 $x + 2^{-n}$보다 작다.
:::

:::hint
(3)에서 (a)로부터 (d)를 얻으려면 $\mathbb{R}$을 길이 $1$인 구간 $[k, k + 1)$로 나누고, 조각마다 $[0, 1)$로 옮겨 재어 더하라.
:::

:::proof
$0$과 $1$의 길이 $n$인 열 $e = (e_1, \dots, e_n)$에 대하여 $s(e) = \sum_{i=1}^{n} e_i 2^{-i}$로 쓴다. $2^n s(e) = \sum_{i=1}^{n} e_i 2^{n-i}$이고, $n$에 관한 귀납법으로 $e$에 $2^n s(e)$를 짝짓는 함수는 $\{0, \dots, 2^n - 1\}$로의 전단사이다($2^{n+1} s(e, t) = 2 \cdot 2^n s(e) + t$, $t \in \{0, 1\}$).

**(1)** [[geometric-series|등비급수]]의 (2)에 의해 $\sum_n 2^{-n} = 1$이므로 급수는 수렴하고 $0 \le V \le 1$이다. $S_n = \sum_{i=1}^{n} d_i 2^{-i}$로 두면 $S_n \le V \le S_n + 2^{-n}$이다. $V$는 확률변수의 점별 극한이므로 확률변수이다([[operations-on-measurable-functions|가측함수의 연산과 극한]]의 (2)).

독립이므로 모든 $e$에서 $P(d_1 = e_1, \dots, d_n = e_n) = 2^{-n}$이고, $S_n$은 $k/2^n$($0 \le k < 2^n$)을 확률 $2^{-n}$씩으로 갖는다. $0 < x \le 1$이라 하고 $M$을 $2^n x \le M$인 가장 작은 자연수라 하면 $M \le 2^n$이고, $k/2^n < x$인 $k$는 $0, \dots, M - 1$이므로 $P(S_n < x) = M/2^n$이다. $M - 1 < 2^n x$이므로
$$
x \le P(S_n < x) < x + 2^{-n}
$$
이다. $V < x$이면 $S_n < x$이므로 $P(V < x) < x + 2^{-n}$이다. 또 $2^{-n} < x$이면, $S_n < x - 2^{-n}$일 때 $V < x$이므로 $P(V < x) \ge P(S_n < x - 2^{-n}) \ge x - 2^{-n}$이다. $n$은 얼마든지 클 수 있으므로 $P(V < x) = x$이다. $x = 0$이면 분명하다. $x = 1$에서 $P(V = 1) = 1 - P(V < 1) = 0$이다. $U$는 가측집합 위로 이어 붙인 것이므로 확률변수이고, $0 < x \le 1$이면 $P(U < x) = P(V < x) + P(V = 1) = x$이다.

**(2)** 길이 $n$인 열 $e$에 대하여 $I_e = [s(e), s(e) + 2^{-n})$으로 두자. $n$에 관한 귀납법으로
$$
\begin{aligned}
&\{d_1 = e_1, \dots, d_n = e_n\} \\
&\quad = \{U \in I_e\}
\end{aligned}
$$
임을 보인다. $n = 0$이면 $I_e = [0, 1)$로 읽어 성립한다. $n$에서 성립한다고 하고 $s(e) = k/2^n$이라 하자. $I_e$의 오른쪽 절반은 $[(2k + 1)/2^{n+1}, (2k + 2)/2^{n+1})$로 $D_{n+1}$을 이루는 구간의 하나이고, 왼쪽 절반 $[2k/2^{n+1}, (2k + 1)/2^{n+1})$은 그 구간들과 만나지 않는다. 그래서 $U \in I_e$일 때 $d_{n+1} = 1$인 것은 $U$가 오른쪽 절반에 든다는 것이고, 두 절반은 $I_{(e, 1)}$과 $I_{(e, 0)}$이다.

$0 \le a \le b \le 1$이면 $P(U \in [a, b)) = P(U < b) - P(U < a) = b - a$이므로 이 사건의 확률은 $2^{-n}$이다. $B_1, \dots, B_n$이 보렐 집합이고 $B_i$가 갖는 $\{0, 1\}$의 원소의 개수를 $m_i$라 하면 $P(d_1 \in B_1, \dots, d_n \in B_n) = m_1 \cdots m_n 2^{-n}$이다. $i$만 남기고 나머지를 $\mathbb{R}$로 두면 $P(d_i \in B_i) = m_i/2$이므로 [[independence-of-sigma-algebras|σ-대수의 독립]]의 (3)에 의해 $(d_n)$은 독립이고 $P(d_n = 1) = 1/2$이다. $s(d_1, \dots, d_n) \le U < s(d_1, \dots, d_n) + 2^{-n}$이 모든 $n$에서 성립하므로 $U = \sum_n d_n 2^{-n}$이다.

**(3)** (a)이면 (c)이다. 확률공간 $([0, 1), \mathscr{B}([0, 1)), \lambda)$에서 $U(x) = x$로 두면 $\{U < c\}$는 보렐 집합이므로 확률변수이고 $P(U < x) = \lambda([0, x)) = x$이다. (c)이면 (a)이다. $B \in \mathscr{B}([0, 1))$에 $P(U \in B)$를 짝짓는 함수는 측도이고 $[a, b)$에서 $b - a$이다. (b)와 (c)는 (1)과 (2)에 의해 서로 같은 말이다.

(a)이면 (d)이다. 정수 $k$와 $B \in \mathscr{B}(\mathbb{R})$에 대하여 $B_k = \{x \in [0, 1) : x + k \in B\}$로 두자. 평행이동은 연속이므로 $B_k \in \mathscr{B}([0, 1))$이고, $B$에 $\lambda(B_k)$를 짝짓는 함수는 측도이다. $z : \mathbb{N} \to \mathbb{Z}$를 [[n-and-z-have-equal-cardinality|ℕ 과 ℤ 의 크기]]의 전단사라 하면
$$
\rho(B) = \sum_{n=1}^{\infty} \lambda(B_{z(n)})
$$
는 [[measure-examples|측도의 예]]의 (5)의 (ii)에 의해 측도이다. $a \le b$이고 $B = [a, b)$이면 $\lambda(B_k)$는 $[a, b) \cap [k, k + 1)$의 길이이고 유한 개의 $k$에서만 $0$이 아니다. $[a, b)$는 이 조각들의 서로소인 합집합이므로 길이의 합은 $b - a$이다. (d)이면 (a)이다. (d)의 측도를 $[0, 1)$로 제한하면 된다([[measure-examples|측도의 예]]의 (6)의 (ii)).

(e)이면 (b)이다. 확장한 측도를 준 $\{1, 2\}^{\mathbb{N}}$에서 $d_n(x) = x_n - 1$로 두면 $\{d_n = 1\} \in \mathcal{C}_{\{1, 2\}}$이고 길이 $n$인 모든 열 $e$에서 $P(d_1 = e_1, \dots, d_n = e_n) = 2^{-n}$이다. (2)의 끝 계산에 의해 $(d_n)$은 공정한 동전의 열이다. (b)이면 (e)이다. $\omega$에 $n$번째 글자가 $d_n(\omega) + 1$인 열을 짝짓는 함수를 $W : \Omega \to \{1, 2\}^{\mathbb{N}}$이라 하자. 길이 $n$인 낱말 $u$에서 $W^{-1}([u])$는 확률이 $2^{-n}$인 사건이고, $\mathcal{C}_{\{1, 2\}}$의 원소는 길이가 같은 유한 개의 낱말의 기둥집합의 합집합이므로 그 역상도 사건이다. [[measurable-function|가측함수]]의 (1)에 의해 $W$는 $\sigma(\mathcal{C}_{\{1, 2\}})$에 대하여 가측이고, $W$의 분포는 $[u]$에서 $2^{-n}$이다. 그 분포를 $\mathcal{C}_{\{1, 2\}}$로 줄인 것은 [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (3)의 (i)에 의해 (e)의 확률이다.

(d)의 측도가 하나뿐인 것은, $[a, b)$ 꼴의 집합 전체가 π-계이고 $[-j, j)$가 증가하며 $\mathbb{R}$을 덮으므로 [[pi-lambda-theorem|π-λ 정리와 유한 측도의 유일성]]의 (4)에서 나온다. $\{x < c\}$가 $[-j, \max\{-j, c\})$들의 합집합이므로 이 π-계는 $\mathscr{B}(\mathbb{R})$를 생성한다. 마지막 등식은 (L)의 측도가 하나뿐이라는 것이다.

**(4)** (i) $\varepsilon > 0$이라 하자. [[null-set-of-reals|ℝ 의 영집합]]의 (1)의 (ii)에 의해 $N$은 길이의 합이 $\varepsilon$보다 작은 열린구간의 열로 덮인다. 열린구간 $(\alpha, \beta)$는 $[\alpha, \beta)$에 포함되므로 그 측도는 $\beta - \alpha$ 이하이고, 가산 준가법에 의해 $\lambda_{\mathbb{R}}(N) < \varepsilon$이다.

(ii) $\varphi$가 계단함수이면 계단 꼴의 값과 구간으로 계산해 $\varphi$는 $\lambda_{\mathbb{R}}$-적분가능하고 $\int \varphi\,d\lambda_{\mathbb{R}} = \int_{\mathbb{R}} \varphi$이다([[step-function|계단함수와 그 적분]]의 (4)의 (ii)). $f$의 표현 $(\varphi_n)$을 잡으면 (조건 A)에 의해 $\sum_n \int |\varphi_n|\,d\lambda_{\mathbb{R}} < \infty$이고, (조건 B)에 의해 $\sum_n |\varphi_n(x)| < \infty$인 모든 $x$에서 $f(x) = \sum_n \varphi_n(x)$이다. [[termwise-integration-of-series-for-a-measure|함수항 급수의 항별 적분]]의 (3)과 (5)에 의해 $f$는 $\lambda_{\mathbb{R}}$-적분가능하고
$$
\begin{aligned}
&\int f\,d\lambda_{\mathbb{R}} = \sum_{n=1}^{\infty} \int \varphi_n\,d\lambda_{\mathbb{R}} \\
&\quad = \sum_{n=1}^{\infty} \int_{\mathbb{R}} \varphi_n = \int_{\mathbb{R}} f
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[동전으로 읽은 $3/8$보다 작을 확률]
$U = \sum_n d_n 2^{-n}$이 $3/8$보다 작은 것은, $(d_1, d_2) = (0, 0)$이거나 $(d_1, d_2, d_3) = (0, 1, 0)$일 때입니다. 앞의 경우 $U$는 $[0, 1/4)$에, 뒤의 경우 $[1/4, 3/8)$에 듭니다. 확률을 더하면 $1/4 + 1/8 = 3/8$입니다. 이 계산에는 동전을 세 번까지만 던진 결과가 쓰입니다. 끝점이 $k/2^n$ 꼴이 아니면 유한 번의 결과만으로는 끝나지 않고, 그래서 증명에서 양쪽으로 끼웁니다.
:::

:::counterexample[앞 몇 번의 던지기만 쓴 수]
$S_2 = d_1/2 + d_2/4$는 $0$, $1/4$, $1/2$, $3/4$를 확률 $1/4$씩으로 갖습니다. $P(S_2 < 1/8) = P(S_2 = 0) = 1/4$이므로 $S_2$는 고르지 않습니다. 자릿수를 늘리면 오차는 $2^{-n}$보다 작아지지만 어느 $n$에서도 $0$이 되지는 않습니다. [[no-infinite-independent-family-on-discrete-space|이산 확률공간 위의 독립인 사건의 열]]의 (3)의 (ii)에 의해 이산 확률공간에는 공정한 동전의 열이 없으므로, 점마다 확률을 주는 방법으로는 $U$를 만들 수 없습니다.
:::

## 확인 질문

:::check[$U$가 고른 확률변수이면 $1 - U$도 고른 확률변수인가?]
$1 - U$의 값은 $(0, 1]$에 들어서 정의를 그대로 만족하지는 않습니다. 하지만 $P(U = 0) = 0$이므로 $U = 0$인 점에서 값을 $0$으로 바꾸면 고른 확률변수가 됩니다. $0 < x \le 1$일 때 $P(1 - U < x) = P(U > 1 - x) = x$입니다.
:::

:::check[$d_1$을 버리고 $d_2, d_3, \dots$만으로 만든 $\sum_{n=1}^{\infty} d_{n+1} 2^{-n}$의 분포는 어떤가?]
$(d_{n+1})$도 공정한 동전의 열이므로 (1)에 의해 이 수의 분포는 $U$의 분포와 같습니다. 값으로는 $V = \sum_{n=1}^{\infty} d_n 2^{-n}$을 두 배 한 수에서 $d_1$을 뺀 것이고, $d_1$과 독립입니다.
:::
