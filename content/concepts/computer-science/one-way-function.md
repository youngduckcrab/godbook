---
title: 일방향 함수
title_en: One-Way Functions
aliases: [일방향, 일방향 순열, 일방향 함수족, one-way function, one-way permutation, OWF]
kind: definition
field: computer-science
msc: ["94A60", "68Q17"]
level: undergrad
summary: 고르게 뽑은 입력의 함숫값을 받고 같은 값을 내는 입력을 찾는 일에, 크기가 s 이하인 공격자가 ε 이하의 확률로만 성공하면 그 함수를 (s, ε)-일방향이라 한다. 어떤 함수도 피할 수 없는 공격의 크기와 확률을 적고, 의사난수 생성기가 일방향 함수라는 것을 증명한다.
requires: [boolean-circuit, adversary-with-queries, random-variable-and-its-distribution, pseudorandom-generator, properties-of-probability, law-of-total-probability]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "1.3절 끝, p. 6; 9.1절, Definition 33, Example 35, Exercise 10, Definition 36, p. 52; Example 37, p. 53"
    checked: original
    note: "Definition 33 은 회로의 크기 또는 시간 t 로 같은 확률을 어림한다. 이 항목은 회로의 크기만 쓰고, 조언은 크기에 세지 않는다. Exercise 10 은 t 와 ε 의 비를 어림하는 문제이고, (1)은 두 끝의 공격을 따로 적은 것이다. Example 37 은 매개변수가 있는 함수 때문에 일방향 함수족이 필요하다고 말한다. 일방향 함수족의 정의는 그 말을 이 강의의 공격자로 적은 것이다. 일방향 함수가 없으면 거의 모든 암호 방식을 깰 수 있고, 있으면 대칭 열쇠 암호의 문제에 모두 해가 있다는 말이 p. 6 에 있다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_10_public_key_intro.md:58–60 (#owfdef), 62–85 (#privkeydef); lec_25_course_recap.md:40"
    checked: original
    note: "다항 시간 공격자와 무시할 수 있는 확률로 정의한다. 일방향 함수가 있다는 것과 의사난수 생성기가 있다는 것이 서로 같다는 정리를 증명 없이 소개한다. 이 항목의 (2)는 그 가운데 생성기에서 일방향 함수로 가는 쪽을 한 함수에 대하여 수로 적은 것이다. 의사난수 생성기를 비롯한 여러 도구에 일방향 함수가 꼭 필요하다는 말은 lec_25_course_recap.md 에도 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
회로와 크기는 [[boolean-circuit|불 회로]], 공격자, 응답자, 여는 단어, 조언, 공격자의 크기는 [[adversary-with-queries|공격자와 응답자]]의 것이다. 균등 분포를 따른다는 것은 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이고, 의사난수 생성기는 [[pseudorandom-generator|의사난수 생성기]]의 것이다. $n, m \ge 1$은 정수, $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다. 단어 $x$, $u$를 이은 단어를 $xu$로 쓴다.

**질문 없는 공격자.** 응답자의 여는 단어 $y$만 받고 질문을 $0$번 하는 공격자 $\mathcal{A}$를 **질문 없는 공격자**라 하고, $y$를 받았을 때의 출력을 $\mathcal{A}(y)$로 쓴다. $y$와 조언을 읽는 회로 하나이다. 조언은 크기에 세지 않으므로, 이 회로의 입력 몇 개에 정해진 글자를 넣은 것은 크기가 같은 질문 없는 공격자이고, 출력의 글자가 정해진 글자이거나 $y$의 글자이면 그 글자에는 게이트가 들지 않는다.

**일방향 함수.** $f : \{0, 1\}^n \to \{0, 1\}^m$이 함수이고 $X$가 $\{0, 1\}^n$ 위의 균등 분포를 따른다고 하자. $f(X)$를 받아 $\{0, 1\}^n$의 단어를 내는, 크기가 $s$ 이하인 모든 질문 없는 공격자 $\mathcal{A}$에서
$$
P\bigl(f(\mathcal{A}(f(X))) = f(X)\bigr) \le \varepsilon
$$
이면 $f$를 **$(s, \varepsilon)$-일방향 함수**(one-way function)라 한다. 왼쪽의 확률을 $\mathcal{A}$가 $f$를 **거꾸로 푸는 확률**이라 한다. $n = m$이고 $f$가 전단사인 $(s, \varepsilon)$-일방향 함수를 **$(s, \varepsilon)$-일방향 순열**(one-way permutation)이라 한다.

**일방향 함수족.** $\kappa \ge 1$이고 $\mathcal{K} \subseteq \{0, 1\}^\kappa$가 공집합이 아니라 하자. $k \in \mathcal{K}$마다 공집합이 아닌 $D_k \subseteq \{0, 1\}^n$과 함수 $f_k : D_k \to \{0, 1\}^m$이 정해져 있고, $K$는 $\mathcal{K}$에 값을 갖는 확률변수이며, $K = k$일 때 $X$는 $D_k$ 위의 균등 분포를 따른다고 하자. 곧 $P(K = k, X = x)$는 $x \in D_k$이면 $P(K = k)/|D_k|$, 아니면 $0$이다. $K f_K(X)$를 받아 $\{0, 1\}^n$의 단어를 내는, 크기가 $s$ 이하인 모든 질문 없는 공격자 $\mathcal{A}$에서, $x' = \mathcal{A}(K f_K(X))$가 $x' \in D_K$이고 $f_K(x') = f_K(X)$일 확률이 $\varepsilon$ 이하이면 $(f_k)_{k \in \mathcal{K}}$를 $K$에 대한 **$(s, \varepsilon)$-일방향 함수족**이라 한다. $k$를 **열쇠**라 한다.

다음이 성립한다. $f : \{0, 1\}^n \to \{0, 1\}^m$은 함수이다.

1. (피할 수 없는 공격)
   - (i) $f$를 거꾸로 푸는 확률이 $2^{-\min(n, m)}$ 이상이고 크기가 $0$인 질문 없는 공격자가 있다. 따라서 $f$가 $(s, \varepsilon)$-일방향이면 $\varepsilon \ge 2^{-\min(n, m)}$이다.
   - (ii) $f$를 거꾸로 푸는 확률이 $1$이고 크기가 $n(5 \cdot 2^m - 4)$인 질문 없는 공격자가 있다. 따라서 $f$가 $(s, \varepsilon)$-일방향이고 $s \ge n(5 \cdot 2^m - 4)$이면 $\varepsilon \ge 1$이다.
2. (의사난수 생성기는 일방향이다) $m > n$이고 $f$를 계산하는 크기 $r$인 회로가 있다고 하자. $f$가 $(s + r + 5m, \varepsilon)$-의사난수 생성기이면 $f$는 $(s, \varepsilon + 2^{n-m})$-일방향이다.
3. (그대로 보여 주는 부분) $l \ge 1$이고 $x \in \{0, 1\}^n$, $u \in \{0, 1\}^l$에서 $f'(xu) = f(x)u$인 함수를 $f' : \{0, 1\}^{n+l} \to \{0, 1\}^{m+l}$이라 하자. $f'$이 $(s, \varepsilon)$-일방향인 것은 정확히 $f$가 $(s, \varepsilon)$-일방향일 때이다. $f$가 전단사이면 $f'$도 전단사이다.
4. (열쇠마다 일방향이면) 모든 $k \in \mathcal{K}$에서 $D_k = \{0, 1\}^n$이고 $f_k$가 $(s, \varepsilon)$-일방향이면 $(f_k)$는 어떤 $K$에 대해서도 $(s, \varepsilon)$-일방향 함수족이다. $\mathcal{K}$의 원소가 하나이고 $D_k = \{0, 1\}^n$이면, $(f_k)$가 $(s, \varepsilon)$-일방향 함수족인 것은 정확히 $f_k$가 $(s, \varepsilon)$-일방향일 때이다.
:::

:::english
Circuits and size are as in "Boolean circuits"; adversaries, responders, the opening word, advice and the size of an adversary as in "adversaries and responders"; "uniformly distributed" as in "random variables and their distributions"; pseudorandom generators as in "pseudorandom generators". Here $n, m \ge 1$ and $s \ge 0$ are integers and $\varepsilon \ge 0$ is a real number. The concatenation of words $x$, $u$ is written $xu$.

**Adversaries without queries.** An adversary $\mathcal{A}$ that receives only the opening word $y$ of a responder and asks no query is called an **adversary without queries**, and its output on $y$ is written $\mathcal{A}(y)$. It is a single circuit reading $y$ and the advice. Since advice is not counted in the size, putting fixed letters into some inputs of this circuit gives an adversary without queries of the same size, and an output letter that is a fixed letter or a letter of $y$ costs no gate.

**One-way functions.** Let $f : \{0, 1\}^n \to \{0, 1\}^m$ be a function and let $X$ be uniformly distributed on $\{0, 1\}^n$. If
$$
P\bigl(f(\mathcal{A}(f(X))) = f(X)\bigr) \le \varepsilon
$$
for every adversary $\mathcal{A}$ without queries of size at most $s$ that receives $f(X)$ and outputs a word of $\{0, 1\}^n$, then $f$ is called an **$(s, \varepsilon)$-one-way function**. The probability on the left is the probability that $\mathcal{A}$ **inverts** $f$. An $(s, \varepsilon)$-one-way function with $n = m$ that is bijective is called an **$(s, \varepsilon)$-one-way permutation**.

**One-way families.** Let $\kappa \ge 1$ and let $\mathcal{K} \subseteq \{0, 1\}^\kappa$ be nonempty. For each $k \in \mathcal{K}$ let a nonempty $D_k \subseteq \{0, 1\}^n$ and a function $f_k : D_k \to \{0, 1\}^m$ be given; let $K$ be a random variable with values in $\mathcal{K}$, and let $X$ be uniformly distributed on $D_k$ given $K = k$. That is, $P(K = k, X = x)$ is $P(K = k)/|D_k|$ if $x \in D_k$ and $0$ otherwise. If, for every adversary $\mathcal{A}$ without queries of size at most $s$ that receives $K f_K(X)$ and outputs a word of $\{0, 1\}^n$, the probability that $x' = \mathcal{A}(K f_K(X))$ satisfies $x' \in D_K$ and $f_K(x') = f_K(X)$ is at most $\varepsilon$, then $(f_k)_{k \in \mathcal{K}}$ is called an **$(s, \varepsilon)$-one-way family** with respect to $K$. We call $k$ the **key**.

The following hold. Let $f : \{0, 1\}^n \to \{0, 1\}^m$ be a function.

1. (Unavoidable attacks)
   - (i) There is an adversary without queries of size $0$ that inverts $f$ with probability at least $2^{-\min(n, m)}$. Hence if $f$ is $(s, \varepsilon)$-one-way, then $\varepsilon \ge 2^{-\min(n, m)}$.
   - (ii) There is an adversary without queries of size $n(5 \cdot 2^m - 4)$ that inverts $f$ with probability $1$. Hence if $f$ is $(s, \varepsilon)$-one-way and $s \ge n(5 \cdot 2^m - 4)$, then $\varepsilon \ge 1$.
2. (Pseudorandom generators are one-way) Let $m > n$ and suppose that $f$ is computed by a circuit of size $r$. If $f$ is an $(s + r + 5m, \varepsilon)$-pseudorandom generator, then $f$ is $(s, \varepsilon + 2^{n-m})$-one-way.
3. (A part shown in the clear) Let $l \ge 1$ and let $f' : \{0, 1\}^{n+l} \to \{0, 1\}^{m+l}$ be the function with $f'(xu) = f(x)u$ for $x \in \{0, 1\}^n$, $u \in \{0, 1\}^l$. Then $f'$ is $(s, \varepsilon)$-one-way exactly when $f$ is $(s, \varepsilon)$-one-way. If $f$ is bijective, so is $f'$.
4. (One-way for every key) If $D_k = \{0, 1\}^n$ and $f_k$ is $(s, \varepsilon)$-one-way for every $k \in \mathcal{K}$, then $(f_k)$ is an $(s, \varepsilon)$-one-way family with respect to every $K$. If $\mathcal{K}$ has one element and $D_k = \{0, 1\}^n$, then $(f_k)$ is an $(s, \varepsilon)$-one-way family exactly when $f_k$ is $(s, \varepsilon)$-one-way.
:::

## 직관

전화번호부에서 이름으로 번호를 찾기는 쉽지만 번호로 이름을 찾기는 어렵습니다. 이름을 번호로 바꾸는 것이 $f$이고, 번호를 받아 그 번호를 쓰는 사람의 이름을 대는 것이 거꾸로 푸는 일입니다. 정의는 "어렵다"를 두 수로 적습니다. 게이트를 $s$개까지 쓰는 상대가 성공할 확률이 $\varepsilon$ 이하라는 것입니다.

정의에서 눈여겨볼 것이 셋 있습니다. 첫째, 공격자는 원래의 $X$를 찾을 필요가 없고 $f$의 값이 같은 입력이면 됩니다. 한 번호를 여러 사람이 쓴다면 그 가운데 아무나 대도 됩니다. 둘째, 확률은 입력 $X$를 고르게 뽑은 것에 대한 것입니다. 몇몇 입력에서만 어려운 것으로는 모자랍니다. 셋째, $f$를 계산하기 쉽다는 조건은 정의에 넣지 않았습니다. 필요할 때마다 $f$를 계산하는 회로의 크기 $r$를 함께 적습니다.

(1)은 $s$와 $\varepsilon$을 아무렇게나 바랄 수 없다는 것입니다. 늘 같은 답을 내기만 해도 $2^{-\min(n, m)}$의 확률로 맞고, 답을 모두 적은 표를 회로로 만들면 언제나 맞습니다. 그래서 출력이 짧은 함수는 좋은 일방향 함수가 될 수 없습니다.

(2)는 의사난수를 만드는 함수가 있으면 일방향 함수도 있다는 것입니다. 생성기의 출력에서 씨앗을 찾아낼 수 있다면, 씨앗이 찾아지는지를 보고 생성기의 출력과 고르게 뽑은 단어를 구별할 수 있기 때문입니다. 순열이라는 조건을 더하면 거꾸로 일방향 순열에서 의사난수 생성기를 만들 수 있습니다. 이것은 [[pseudorandom-generator-from-one-way-permutation|일방향 순열로 만든 의사난수 생성기]]에서 증명합니다.

일방향 함수족은 열쇠 $k$를 공개하고 $f_k$를 쓰는 상황을 적은 것입니다. 공격자의 조언은 열쇠가 뽑히기 전에 정해지므로, 열쇠 하나하나에 맞춘 비결을 조언에 담을 수 없습니다. 이 항목의 어떤 문장도 쓸모 있는 $s$와 $\varepsilon$을 갖는 일방향 함수가 실제로 있다고 주장하지 않습니다.

## 증명

:::idea
(1)은 가장 자주 나오는 값을 노리는 상수 답과, 답을 모두 적은 표이다. (2)는 거꾸로 푸는 공격자의 답을 $f$에 넣어 확인하는 회로를 구별하는 회로로 쓴다. (3)은 $u$를 조언으로 고정한다.
:::

:::hint
(1)의 (i)에서 $f$의 값은 몇 가지인가? 그 가운데 하나는 나올 확률이 얼마 이상이어야 하는가?
:::

:::hint
(2)에서 고르게 뽑은 $y \in \{0, 1\}^m$이 $f$의 값일 확률은 얼마 이하인가? $f$의 값이 아닌 $y$에서는 어떤 공격자도 성공하지 못한다.
:::

:::proof
공격자와 응답자의 번호는 "AD"를 붙여 인용한다. 확률의 단조성은 [[properties-of-probability|확률의 기본 성질]]의 (1)이다.

**(1)의 (i)** $f$의 값 전체의 집합을 $I$라 하면 $1 \le |I| \le \min(2^n, 2^m) = 2^{\min(n, m)}$이다. $\sum_{y \in I} P(f(X) = y) = 1$이므로 $P(f(X) = y_0) \ge 1/|I|$인 $y_0 \in I$가 있다. $f(x_0) = y_0$인 $x_0$을 잡아 조언으로 두고, 여는 단어를 읽지 않고 $x_0$을 내는 공격자를 $\mathcal{A}$라 하자. 크기는 $0$이다. $f(X) = y_0$이면 성공하므로 거꾸로 푸는 확률은 $1/|I| \ge 2^{-\min(n, m)}$ 이상이다. $f$가 $(s, \varepsilon)$-일방향이면 $0 \le s$이므로 이 확률은 $\varepsilon$ 이하이다.

**(1)의 (ii)** $y \in I$이면 $f(g(y)) = y$이고 $y \notin I$이면 $g(y) = 0^n$인 함수 $g : \{0, 1\}^m \to \{0, 1\}^n$이 있다. 예를 들어 $f(x) = y$인 $x$ 가운데 사전순으로 가장 앞의 것을 $g(y)$로 정한다. [[boolean-circuit|불 회로]]의 (4)에 의해 $g$를 계산하는 크기 $n(5 \cdot 2^m - 4)$인 회로가 있고, 이것이 구하는 공격자이다.

**(2)** $\mathcal{A}$가 $f(X)$를 받는 크기 $s$ 이하의 질문 없는 공격자이고 거꾸로 푸는 확률이 $\delta$라 하자. $y \in \{0, 1\}^m$에서 $f(\mathcal{A}(y)) = y$이면 $1$, 아니면 $0$을 내는 공격자를 $D$라 하자. $\mathcal{A}$의 뒤에 $f$를 계산하는 크기 $r$인 회로를 잇고, 그 출력이 $y$와 같은지를 AD (4)에 의해 게이트 $5m$개 이하로 물으면 되므로 $D$의 크기는 $s + r + 5m$ 이하이다. $P(D(f(X)) = 1) = \delta$이다. $V$가 $\{0, 1\}^m$ 위의 균등 분포를 따르면, $D(V) = 1$일 때 $V$는 $f$의 값이고 $f$의 값은 $2^n$개 이하이므로 $P(D(V) = 1) \le 2^n/2^m$이다. $f$가 $(s + r + 5m, \varepsilon)$-의사난수 생성기이므로
$$
\begin{aligned}
\delta &= P(D(f(X)) = 1) \\
&\le P(D(V) = 1) + \varepsilon \\
&\le 2^{n-m} + \varepsilon
\end{aligned}
$$
이다.

**(3)** $X$와 $U$가 독립이고 각각 $\{0, 1\}^n$, $\{0, 1\}^l$ 위의 균등 분포를 따르면 $XU$는 $\{0, 1\}^{n+l}$ 위의 균등 분포를 따른다.

$f$가 $(s, \varepsilon)$-일방향이고 $\mathcal{A}'$이 $f(X)U$를 받는 크기 $s$ 이하의 공격자라 하자. $\mathcal{A}'(yu)$의 처음 $n$글자를 $\mathcal{A}'_1(yu)$로 쓴다. $\mathcal{A}'$이 $f'$을 거꾸로 풀면 $f(\mathcal{A}'_1(f(X)U)) = f(X)$이다. $u \in \{0, 1\}^l$를 정하면 $y$에서 $\mathcal{A}'_1(yu)$를 내는 것은 $u$를 조언에 넣은 크기 $s$ 이하의 공격자이므로, 거꾸로 푸는 확률이 $\varepsilon$ 이하이다. $U$는 $X$와 독립이므로 $\mathcal{A}'$이 거꾸로 푸는 확률은 이 확률들의 $u$에 대한 평균 이하이고, 따라서 $\varepsilon$ 이하이다.

거꾸로 $f'$이 $(s, \varepsilon)$-일방향이고 $\mathcal{A}$가 $f(X)$를 받는 크기 $s$ 이하의 공격자라 하자. $yu$에서 $\mathcal{A}(y)u$를 내는 공격자는 크기가 같고, $f(\mathcal{A}(y)) = y$인 것과 $f'(\mathcal{A}(y)u) = yu$인 것은 같은 말이다. 따라서 $\mathcal{A}$가 $f$를 거꾸로 푸는 확률은 이 공격자가 $f'$을 거꾸로 푸는 확률과 같고 $\varepsilon$ 이하이다.

$f$가 전단사이면 $yu$에 $f^{-1}(y)u$를 대응시키는 함수가 $f'$의 역함수이다.

**(4)** $\mathcal{A}$가 $K f_K(X)$를 받는 크기 $s$ 이하의 공격자라 하자. $P(K = k) > 0$인 $k$를 정하면, $K = k$일 때 $X$는 $\{0, 1\}^n$ 위의 균등 분포를 따르고, $y$에서 $\mathcal{A}(ky)$를 내는 것은 $k$를 조언에 넣은 크기 $s$ 이하의 공격자이다. 그래서 $K = k$일 때 $\mathcal{A}$가 성공할 조건부 확률은 $\varepsilon$ 이하이고, [[law-of-total-probability|전확률 공식]]에 의해 성공할 확률도 $\varepsilon$ 이하이다.

$\mathcal{K} = \{k\}$이고 $(f_k)$가 $(s, \varepsilon)$-일방향 함수족이라 하자. $\mathcal{A}$가 $f_k(X)$를 받는 크기 $s$ 이하의 공격자이면 $ky$에서 $\mathcal{A}(y)$를 내는 공격자의 크기가 같고 성공할 확률도 같으므로 $\varepsilon$ 이하이다. 다른 방향은 앞의 것이다.
:::

## 예시와 반례

:::example[원래 입력을 몰라도 거꾸로 푼다]
$x \in \{0, 1\}^3$에서 $f(x) = (x(1) \wedge x(2))\,x(3)$인 $f : \{0, 1\}^3 \to \{0, 1\}^2$을 봅시다. $y = y(1)y(2)$를 받으면 $x' = y(1)y(1)y(2)$를 냅니다. $f(x') = (y(1) \wedge y(1))\,y(2) = y$이므로 언제나 성공합니다. 출력의 글자가 모두 $y$의 글자이므로 크기는 $0$입니다.

이 공격자가 원래의 $X$를 맞히는 것은 $X(1) = X(2)$일 때뿐이고 그 확률은 $\frac{1}{2}$입니다. 그래도 $f$는 $\varepsilon < 1$인 어떤 $\varepsilon$에 대해서도 $(0, \varepsilon)$-일방향이 아닙니다.
:::

:::counterexample[정보를 모두 지우는 함수]
$f(x) = 0^m$인 상수함수는 출력에서 $x$에 관하여 아무것도 알 수 없습니다. 그러나 일방향 함수가 아닙니다. 아무 단어나 내도 $f$의 값이 $0^m$으로 같으므로 크기 $0$인 공격자가 확률 $1$로 거꾸로 풉니다. 입력을 알아내기 어렵다는 것과 거꾸로 풀기 어렵다는 것은 다른 성질입니다.
:::

:::counterexample[계산은 되지만 숨기지 않는 함수]
항등함수 $f(x) = x$는 $y$를 그대로 내면 풀립니다. 자리의 순서를 바꾸는 함수, 정해진 단어를 $\oplus$로 더하는 함수도 역함수를 작은 회로로 계산할 수 있습니다. 앞의 것은 게이트가 $0$개, 뒤의 것은 [[adversary-with-queries|공격자와 응답자]]의 (4)에 의해 $n$개 이하로 됩니다. 그래서 $s \ge n$이고 $\varepsilon < 1$이면 이 함수들은 $(s, \varepsilon)$-일방향이 아닙니다.
:::

:::remark[후보에 대하여]
트레비산의 강의록은 부분집합의 합을 내는 함수와 소수를 법으로 한 거듭제곱을 일방향 함수의 후보로 듭니다. 후보라는 말은 큰 공격자를 막는다는 증명이 있다는 뜻이 아닙니다. 이 강의는 "이 함수가 $(s, \varepsilon)$-일방향이면"이라는 가정으로만 씁니다.
:::

## 확인 질문

:::check[출력이 한 글자인 함수는 얼마나 좋은 일방향 함수가 될 수 있나요?]
$m = 1$이면 (1)의 (i)에 의해 $\varepsilon \ge 2^{-1} = \frac{1}{2}$입니다. 또 (1)의 (ii)에서 $n(5 \cdot 2 - 4) = 6n$이므로, $s \ge 6n$이면 $\varepsilon \ge 1$입니다. $\varepsilon \ge 1$이면 정의의 조건은 어떤 함수에서도 성립하므로 뜻이 없습니다.
:::

:::check[$f$가 $(s, \varepsilon)$-일방향이고 $g(x) = f(x)0$이면 $g$는 어떤가요?]
$g$도 $(s, \varepsilon)$-일방향입니다. $\mathcal{A}$가 $g(X)$를 받는 공격자이면, $y$에서 $\mathcal{A}(y0)$을 내는 공격자는 마지막 글자 $0$을 조언에 넣은 것이라 크기가 같습니다. $g(x') = y0$인 것은 정확히 $f(x') = y$일 때이므로 거꾸로 푸는 확률도 같습니다. 그래서 일방향 함수의 출력 가운데 어떤 글자는 늘 $0$이어도 됩니다.
:::
