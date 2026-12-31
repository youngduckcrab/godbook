---
title: 충돌 저항 해시족과 생일 공격
title_en: Collision-Resistant Hash Families and the Birthday Attack
aliases: [충돌 저항 해시 함수, 충돌 저항, 생일 공격, collision-resistant hash function, collision resistance, birthday attack]
kind: definition
field: computer-science
msc: ["94A60", "60C05"]
level: undergrad
summary: 열쇠를 공개해도 값이 같은 서로 다른 두 입력을 찾기 어려운 해시족을 정의한다. 열쇠가 없으면 이 정의를 만족할 수 없음을 보이고, 값의 분포가 어떻든 고르게 뽑은 입력 q 개에서 충돌이 나올 확률의 아래 한계를 증명한다. 그래서 출력이 n 글자인 해시족은 2 의 n/2 제곱쯤의 계산을 견디지 못한다. 보편 해시족과의 관계도 적는다.
requires: [one-way-function, adversary-with-queries, boolean-circuit, exponential-function, number-of-injections, universal-hash-family, pigeonhole-principle, birthday-problem, derivative-and-monotonicity, laws-of-exponential-function, existence-and-uniqueness-of-finite-fields]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "8.2.1절, Definition 31, p. 45; 생일 공격과 Exercise 9, p. 45–46"
    checked: original
    note: "정의가 같다. 생일 공격은 p. 46 에 있다. 이 항목은 값의 분포가 고르지 않아도 충돌이 더 잘 일어난다는 것을 (2)의 (i)로 증명하고, 공격자의 게이트를 센다. (1)의 앞부분처럼 비둘기집 원리로 충돌이 늘 있다는 것과 '충돌이 있다는 것과 찾는다는 것'의 구별은 p. 45–46 에 있다. '쌍을 모두 견주지 않아도 된다'처럼 값을 정렬하는 방법도 p. 46 에 있다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_07_hash_functions.md:224–261 (#randomcrhlem, #crhdef, #crhvsprfrem)"
    checked: original
    note: "열쇠가 공개된다는 점에서 의사난수 함수와 다르다는 설명과, 무작위 함수에서 질문 T 번으로 충돌을 찾을 확률이 T²/2^n 이하라는 보조정리(#randomcrhlem), 생일 공격의 크기가 출력의 길이의 절반에 달려 있다는 각주가 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
질문 없는 공격자는 [[one-way-function|일방향 함수]], 조언과 크기는 [[adversary-with-queries|공격자와 응답자]], 회로는 [[boolean-circuit|불 회로]], $\exp$는 [[exponential-function|지수함수]], 순열의 수 $P(N, q)$는 [[number-of-injections|단사의 개수와 순열의 수]]의 것이다. $\kappa, n \ge 1$, $m > n$, $s \ge 0$은 정수이고 $\varepsilon \ge 0$은 실수이다. 함수
$$
h : \{0, 1\}^\kappa \times \{0, 1\}^m \to \{0, 1\}^n
$$
에서 $k \in \{0, 1\}^\kappa$를 **열쇠**라 하고 $h_k(x) = h(k, x)$로 쓴다.

**충돌.** $x \ne x'$이고 $h_k(x) = h_k(x')$인 $x, x' \in \{0, 1\}^m$의 쌍 $(x, x')$을 $h_k$의 **충돌**(collision)이라 한다.

**충돌 저항.** $K$가 $\{0, 1\}^\kappa$ 위의 균등 분포를 따른다고 하자. $K$를 받아 $\{0, 1\}^m$의 단어 두 개를 내는, 크기가 $s$ 이하인 모든 질문 없는 공격자 $\mathcal{A}$에서
$$
P\bigl(\mathcal{A}(K)\text{가 } h_K\text{의 충돌이다}\bigr) \le \varepsilon
$$
이면 $h$를 **$(s, \varepsilon)$-충돌 저항 해시족**(collision-resistant hash family)이라 한다. 공격자는 열쇠를 안다.

다음이 성립한다.

1. (열쇠가 하나이면 막을 수 없다) 모든 $k$에서 $h_k$의 충돌이 있다. $k_0 \in \{0, 1\}^\kappa$를 정하면, 크기가 $0$이고 조언만 그대로 내는 공격자가 $h_{k_0}$의 충돌을 낸다. 따라서 $h$가 $(s, \varepsilon)$-충돌 저항이면 $\varepsilon \ge 2^{-\kappa}$이다.
2. (생일 공격) $q \ge 1$은 정수이다.
   - (i) $N \ge 1$이고 $W_1, \dots, W_q$가 원소가 $N$개인 집합에 값을 갖는, 서로 독립이고 같은 분포를 갖는 확률변수이면, 이들이 모두 다를 확률 $p$는
     $$
     \begin{aligned}
     p &\le \frac{P(N, q)}{N^q} \\
     &\le \exp\Bigl(-\frac{q(q - 1)}{2N}\Bigr)
     \end{aligned}
     $$
     을 만족한다. $P(N, q)$는 확률이 아니라 순열의 수이다.
   - (ii) $k$가 무엇이든, $\{0, 1\}^m$ 위의 균등 분포를 따르는 서로 독립인 $X_1, \dots, X_q$ 가운데 $h_k$의 충돌을 이루는 두 개가 있을 확률은
     $$
     \begin{aligned}
     \pi_q = {}&1 - \exp\Bigl(-\frac{q(q - 1)}{2^{n+1}}\Bigr) \\
     &- \frac{q(q - 1)}{2^{m+1}}
     \end{aligned}
     $$
     이상이다.
   - (iii) $h$를 계산하는 크기 $r$인 회로가 있으면, 크기가
     $$
     \begin{aligned}
     &qr + \frac{q(q - 1)}{2} \\
     &\quad \cdot (5n + 6m + 1)
     \end{aligned}
     $$
     이하이고 $\pi_q$ 이상의 확률로 $h_K$의 충돌을 내는 질문 없는 공격자가 있다. 따라서 $h$가 $(s, \varepsilon)$-충돌 저항이고 $s$가 이 수 이상이면 $\varepsilon \ge \pi_q$이다.
3. (보편 해시족과 견주기)
   - (i) $h$가 $(s, \varepsilon)$-충돌 저항이면, $x \ne x'$인 모든 $x, x' \in \{0, 1\}^m$에서 $P(h_K(x) = h_K(x')) \le \varepsilon$이다. 곧 $(h_k)$는 $\varepsilon$-[[universal-hash-family|보편 해시족]]이다.
   - (ii) 거꾸로는 성립하지 않는다. $\kappa = m = 2n$이고 $2^{-n}$-보편 해시족이지만, 크기 $0$인 공격자가 $1 - 4^{-n}$ 이상의 확률로 충돌을 내는 $h$가 있다.
:::

:::english
Adversaries without queries are as in "one-way functions", advice and size as in "adversaries and responders", circuits as in "Boolean circuits", $\exp$ as in "the exponential function", and the number of permutations $P(N, q)$ as in "the number of injections". Here $\kappa, n \ge 1$, $m > n$ and $s \ge 0$ are integers and $\varepsilon \ge 0$ is a real number. In a function
$$
h : \{0, 1\}^\kappa \times \{0, 1\}^m \to \{0, 1\}^n
$$
the word $k \in \{0, 1\}^\kappa$ is called the **key**, and we write $h_k(x) = h(k, x)$.

**Collisions.** A pair $(x, x')$ of words $x, x' \in \{0, 1\}^m$ with $x \ne x'$ and $h_k(x) = h_k(x')$ is called a **collision** of $h_k$.

**Collision resistance.** Let $K$ be uniformly distributed on $\{0, 1\}^\kappa$. If
$$
P\bigl(\mathcal{A}(K)\text{ is a collision of } h_K\bigr) \le \varepsilon
$$
for every adversary $\mathcal{A}$ without queries of size at most $s$ that receives $K$ and outputs two words of $\{0, 1\}^m$, then $h$ is called an **$(s, \varepsilon)$-collision-resistant hash family**. The adversary knows the key.

The following hold.

1. (A single key cannot be protected) For every $k$ there is a collision of $h_k$. For a fixed $k_0 \in \{0, 1\}^\kappa$ an adversary of size $0$ that merely outputs its advice outputs a collision of $h_{k_0}$. Hence if $h$ is $(s, \varepsilon)$-collision-resistant, then $\varepsilon \ge 2^{-\kappa}$.
2. (Birthday attack) Let $q \ge 1$ be an integer.
   - (i) If $N \ge 1$ and $W_1, \dots, W_q$ are independent, identically distributed random variables with values in a set of $N$ elements, then the probability $p$ that they are all different satisfies
     $$
     \begin{aligned}
     p &\le \frac{P(N, q)}{N^q} \\
     &\le \exp\Bigl(-\frac{q(q - 1)}{2N}\Bigr).
     \end{aligned}
     $$
     Here $P(N, q)$ is the number of permutations, not a probability.
   - (ii) For every $k$, the probability that two of the independent random variables $X_1, \dots, X_q$, each uniformly distributed on $\{0, 1\}^m$, form a collision of $h_k$ is at least
     $$
     \begin{aligned}
     \pi_q = {}&1 - \exp\Bigl(-\frac{q(q - 1)}{2^{n+1}}\Bigr) \\
     &- \frac{q(q - 1)}{2^{m+1}}.
     \end{aligned}
     $$
   - (iii) If there is a circuit of size $r$ computing $h$, then there is an adversary without queries of size at most
     $$
     \begin{aligned}
     &qr + \frac{q(q - 1)}{2} \\
     &\quad \cdot (5n + 6m + 1)
     \end{aligned}
     $$
     that outputs a collision of $h_K$ with probability at least $\pi_q$. Hence if $h$ is $(s, \varepsilon)$-collision-resistant and $s$ is at least this number, then $\varepsilon \ge \pi_q$.
3. (Comparison with universal hash families)
   - (i) If $h$ is $(s, \varepsilon)$-collision-resistant, then $P(h_K(x) = h_K(x')) \le \varepsilon$ for all $x, x' \in \{0, 1\}^m$ with $x \ne x'$. That is, $(h_k)$ is an $\varepsilon$-universal hash family.
   - (ii) The converse fails. There is an $h$ with $\kappa = m = 2n$ that is a $2^{-n}$-universal hash family although an adversary of size $0$ outputs a collision with probability at least $1 - 4^{-n}$.
:::

## 직관

해시 함수는 긴 단어를 짧은 단어로 줄입니다. 긴 파일 대신 짧은 값만 서명하거나 보관하려면, 값이 같은 다른 파일을 누가 만들어 낼 수 없어야 합니다. 그런데 줄이는 함수에는 값이 같은 두 입력이 반드시 있습니다. 그래서 "충돌이 없다"가 아니라 "충돌을 찾기 어렵다"를 요구합니다.

여기서 열쇠가 필요한 까닭이 나옵니다. 함수가 하나로 정해져 있으면, 충돌 하나를 이미 쪽지에 적어 온 사람을 막을 수 없습니다. 아무도 그 쪽지를 쓰는 법을 모르더라도 쪽지는 있습니다. 열쇠를 나중에 고르게 뽑으면 쪽지 하나로는 모든 열쇠를 감당할 수 없습니다. 열쇠는 비밀이 아닙니다. 공격자도 봅니다. 고르게 뽑힌다는 것만 중요합니다.

생일 공격은 어떤 해시족도 피하지 못하는 한계입니다. 사람이 $23$명만 모여도 생일이 같은 두 사람이 있을 확률이 절반을 넘는 것과 같습니다. 값이 $N = 2^n$가지일 때 입력을 $\sqrt{N} = 2^{n/2}$개의 몇 배만 넣어 보면 같은 값이 나옵니다. 값이 고르게 퍼져 있지 않으면 충돌은 더 잘 일어납니다. 생일이 특정한 날에 몰려 있으면 겹치기가 더 쉬운 것과 같습니다. 이것이 (2)의 (i)입니다.

(3)은 [[universal-hash-family|보편 해시족]]과의 차이입니다. 보편 해시족에서는 두 입력을 먼저 정하고 그다음에 열쇠를 뽑습니다. 충돌 저항에서는 열쇠를 본 뒤에 두 입력을 고릅니다. 순서가 바뀌면 공격자가 훨씬 유리합니다.

## 성질의 증명

:::idea
생일 공격에서는 평균보다 가벼운 값과 무거운 값을 하나씩 골라 무게를 옮긴다. 한쪽을 평균 $\frac{1}{N}$에 맞출 때마다 모두 다를 확률은 줄지 않고, 많아야 $N - 1$번이면 고른 분포에 이른다.
:::

:::hint
$q$개의 값이 모두 다를 확률은, 서로 다른 값 $q$개의 확률의 곱을 모두 더한 것의 $q!$배이다. 두 값의 확률 $a$, $b$만 바꾸고 $a + b$를 그대로 두면 이 합에서 무엇이 달라지는가?
:::

:::proof
공격자와 응답자의 번호는 "AD"를 붙여 인용한다.

**(1)** $m > n$이므로 $2^m > 2^n$이고, [[pigeonhole-principle|비둘기집 원리]]에 의해 $h_k(x) = h_k(x')$인 서로 다른 $x$, $x'$이 있다. $h_{k_0}$의 충돌을 조언으로 두고 그대로 내면 게이트가 들지 않는다. 이 공격자는 $K = k_0$일 때 성공하므로 확률이 $2^{-\kappa}$ 이상이다.

**(2)의 (i)** $q > N$이면 $q$개의 값이 모두 다를 수 없으므로 $p$와 $P(N, q)$가 모두 $0$이다. $q = 1$이면 세 수가 모두 $1$이다. $2 \le q \le N$이라 하자. 원소 $j$의 확률을 $p_j$($1 \le j \le N$)라 하자. 모두 다를 확률은
$$
q! \sum_{J} \prod_{j \in J} p_j
$$
이다. $J$는 $\{1, \dots, N\}$의 원소가 $q$개인 부분집합 전체를 지나간다. 두 번호 $1$, $2$의 확률을 $a$, $b$라 하면 이 합은
$$
ab\,E_{q-2} + (a + b)E_{q-1} + E_q
$$
꼴이다. $E_i$는 나머지 $N - 2$개의 번호에서 $i$개를 고른 곱의 합이고 $0$ 이상이며 $a$, $b$와 관계가 없다.

모든 $p_j$가 $\frac{1}{N}$인 것이 아니면, 합이 $1$이므로 $\frac{1}{N}$보다 작은 $a$와 큰 $b$가 있다. 번호를 바꾸어 이들이 $1$, $2$의 확률이라 하자. $a$를 $\frac{1}{N}$로, $b$를 $a + b - \frac{1}{N}$로 바꾸면 둘 다 $0$ 이상이고 합은 그대로이며
$$
\begin{aligned}
&\frac{1}{N}\Bigl(a + b - \frac{1}{N}\Bigr) - ab \\
&\quad = \Bigl(\frac{1}{N} - a\Bigr)\Bigl(b - \frac{1}{N}\Bigr) > 0
\end{aligned}
$$
이므로 모두 다를 확률은 줄지 않는다. 한 번 바꿀 때마다 확률이 $\frac{1}{N}$인 번호가 하나 이상 늘고, $N - 1$개의 확률이 $\frac{1}{N}$이면 나머지 하나도 그렇다. 그러므로 많아야 $N - 1$번 만에 고른 분포에 이르고, 그때 모두 다를 확률은 [[birthday-problem|생일 문제]]의 (2)의 (i)에 의해 $P(N, q)/N^q$이다.

$t \ge 0$이면 $1 - t \le \exp(-t)$이다. $g(t) = \exp(-t) - 1 + t$는 $g(0) = 0$이고 $t \ge 0$에서 $g'(t) = 1 - \exp(-t) \ge 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $g(t) \ge 0$이기 때문이다. [[birthday-problem|생일 문제]]의 (2)의 (ii)를 되풀이해 쓰면
$$
\begin{aligned}
\frac{P(N, q)}{N^q} &= \prod_{i=1}^{q-1}\Bigl(1 - \frac{i}{N}\Bigr) \\
&\le \prod_{i=1}^{q-1} \exp\Bigl(-\frac{i}{N}\Bigr) \\
&= \exp\Bigl(-\frac{q(q - 1)}{2N}\Bigr)
\end{aligned}
$$
이다. 모든 인수가 $0$보다 크므로 부등식을 곱할 수 있고, 마지막 등식은 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)이다.

**(ii)** $h_k(X_1), \dots, h_k(X_q)$는 원소가 $2^n$개인 집합에 값을 갖는, 서로 독립이고 같은 분포를 갖는 확률변수이다. (i)에 의해 이들이 모두 다를 확률은 $\exp(-q(q-1)/2^{n+1})$ 이하이다. $i < j$인 쌍마다 $P(X_i = X_j) = 2^{-m}$이고 쌍은 $\frac{q(q-1)}{2}$개이므로 $X_i = X_j$인 쌍이 있을 확률은 $q(q-1)/2^{m+1}$ 이하이다. 두 사건이 모두 일어나지 않으면 값이 같고 입력이 다른 두 개, 곧 충돌이 있다.

**(iii)** $X_1, \dots, X_q$를 $K$와 독립으로 뽑는 무작위 공격자를 생각한다. 뽑은 $x_1, \dots, x_q$는 조언이다. 이 공격자는 $h(K, x_1), \dots, h(K, x_q)$를 구하고, $x_i \ne x_j$인 쌍 $i < j$를 차례로 보며 $h(K, x_i) = h(K, x_j)$이면 지금까지 들고 있던 답을 $(x_i, x_j)$로 바꾼다. 처음에 들고 있는 답은 아무 정해진 단어이다. 한 쌍에 견주기 $5n$개와 길이 $2m$인 두 단어에서 고르기 $3(2m) + 1$개가 드는 것은 AD (4)에 있다. $x_i \ne x_j$인지는 미리 알고 있으므로 게이트가 들지 않는다. 그러므로 크기는 적힌 수 이하이다. $k$마다 (ii)에 의해 성공할 확률이 $\pi_q$ 이상이므로 $K$에 대해 평균해도 그렇고, AD (1)에 의해 $x_1, \dots, x_q$를 고정할 수 있다.

**(3)의 (i)** $x \ne x'$을 조언으로 두고 그대로 내는 공격자는 크기가 $0$이고 성공할 확률이 $P(h_K(x) = h_K(x'))$이다.

**(3)의 (ii)** [[existence-and-uniqueness-of-finite-fields|유한체의 존재와 유일성]]의 (2)에 의해 원소가 $2^n$개인 체 $F$가 있고, 같은 항목의 (3)에 의해 그 표수는 $2$이다. 전단사로 $\{0, 1\}^n$과 $F$를, $\{0, 1\}^{2n}$과 $F^2$을 같은 것으로 보고
$$
h_{(a_1, a_2)}(x_1, x_2) = a_1x_1 + a_2x_2
$$
로 정한다. $(x_1, x_2) \ne (x_1', x_2')$이면 $x_1 \ne x_1'$이거나 $x_2 \ne x_2'$이다. 앞의 경우 $a_2$마다 $a_1(x_1 - x_1') = a_2(x_2' - x_2)$인 $a_1$이 정확히 하나이므로 값이 같을 확률은 $2^{-n}$이다. 뒤의 경우도 같다. 한편 열쇠 $(a_1, a_2)$를 받아 $(a_2, a_1)$과 $(0, 0)$을 내는 공격자는 입력의 차례만 바꾸므로 크기가 $0$이다. 표수가 $2$이므로 $a_1a_2 + a_2a_1 = 0$이고 두 값이 모두 $0$이다. $(a_1, a_2) \ne (0, 0)$이면 충돌이고 그 확률은 $1 - 4^{-n}$이다.
:::

## 예시와 반례

:::example[출력이 64글자일 때의 생일 공격]
$n = 64$, $m = 128$이고 $q = 2^{33}$이라 합시다. $q(q-1)/2^{65}$은 $2$에 가깝습니다. $q(q - 1) = 2^{66} - 2^{33}$이므로 정확히 $2 - 2^{-32}$입니다. $q(q-1)/2^{129}$은 $2^{-63}$보다 작습니다. 그래서 $\pi_q$는 $1 - \exp(-2 + 2^{-32}) - 2^{-63}$ 이상이고, 이 수는 $0.86$보다 큽니다. $h$를 $2^{33}$번 계산하면 어떤 $h$에서든 이만한 확률로 충돌을 얻습니다. 열쇠를 추측하거나 $h$의 구조를 아는 것은 필요하지 않습니다.
:::

:::example[쌍을 모두 견주지 않아도 된다]
(2)의 (iii)의 크기에는 쌍의 개수 $\frac{q(q-1)}{2}$이 들어 있어, $q$가 크면 $h$를 계산하는 값보다 견주는 값이 큽니다. 값을 정렬하면 이웃한 것만 견주어 이 부분을 줄일 수 있습니다. 여기서는 간단한 회로 하나로 충분하므로 정렬하는 회로를 만들지 않았습니다.
:::

:::counterexample[입력의 앞부분만 남기는 함수]
$m > n$이고 $h_k(x)$가 $x$의 처음 $n$글자라 합시다. 열쇠를 쓰지 않으므로 $0^m$과 $0^{m-1}1$이 모든 $k$에서 충돌입니다. 크기 $0$인 공격자가 확률 $1$로 이깁니다. 한편 열쇠 $k \in \{0, 1\}^n$을 써서 $x$의 처음 $n$글자와 $k$를 $\oplus$로 더해도 같은 두 단어가 충돌입니다. 열쇠가 들어 있다는 것만으로는 부족합니다.
:::

:::counterexample[충돌이 있다는 것과 찾는다는 것]
모든 $k$에서 $h_k$의 충돌이 있다는 (1)의 첫 문장은 $h$가 충돌 저항이 아니라는 뜻이 아닙니다. 공격자가 $k$를 받아 충돌을 **계산해** 내야 합니다. $h$를 계산하는 회로가 있다고 해서 $k$마다의 충돌을 내는 작은 회로가 있다는 결론은 나오지 않습니다. 다만 크기를 제한하지 않으면 [[boolean-circuit|불 회로]]의 (4)에 의해 크기 $2m(5 \cdot 2^\kappa - 4)$인 회로가 모든 열쇠의 충돌을 표로 가지고 있을 수 있습니다.
:::

## 확인 질문

:::check[$\varepsilon < 2^{-\kappa}$인 $(s, \varepsilon)$-충돌 저항 해시족이 있나요?]
없습니다. (1)에 의해 조언에 열쇠 하나의 충돌을 적어 온 크기 $0$인 공격자가 $2^{-\kappa}$ 이상의 확률로 성공합니다. 열쇠가 짧으면 충돌 저항의 정도도 그만큼 나빠집니다.
:::

:::check[동전의 앞면이 나올 확률이 $\frac{3}{4}$이면, 두 번 던져 서로 다른 면이 나올 확률은 고른 동전일 때보다 큰가요 작은가요?]
$2 \cdot \frac{3}{4} \cdot \frac{1}{4} = \frac{3}{8}$이고 고른 동전에서는 $\frac{1}{2}$입니다. 작습니다. (2)의 (i)에서 $N = q = 2$인 경우입니다. $P(2, 2)/2^2 = \frac{1}{2}$이고, 고르지 않으면 모두 다를 확률이 더 작아져 충돌이 더 잘 일어납니다.
:::

:::check[(3)의 (ii)의 해시족은 어떤 뜻에서 안전하고 어떤 뜻에서 깨지나요?]
두 입력을 열쇠보다 먼저 정하면 값이 같을 확률이 $2^{-n}$을 넘지 않습니다. 그러나 열쇠를 본 사람은 $a_1x_1 + a_2x_2 = 0$의 $(0, 0)$이 아닌 해를 바로 적습니다. 열쇠를 감추고 쓰는 곳에는 쓸 수 있어도 열쇠를 공개하는 곳에는 쓸 수 없습니다.
:::
