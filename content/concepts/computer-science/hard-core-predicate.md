---
title: 하드코어 비트
title_en: Hard-Core Predicates
aliases: [하드코어 술어, 다음 글자 맞히기, hard-core predicate, hard-core bit, hardcore bit]
kind: definition
field: computer-science
msc: ["94A60", "68Q17"]
level: undergrad
summary: f(x) 를 보고 x 에서 정해지는 한 글자 B(x) 를 1/2 보다 많이 높은 확률로 맞힐 수 없을 때 B 를 f 의 하드코어 비트라 한다. 한 글자를 맞히는 일과 그 글자를 고르게 뽑은 글자나 뒤집은 글자와 구별하는 일이 게이트 몇 개의 차이로 같은 일임을 증명한다. 단사 함수에 하드코어 비트가 있으면 그 함수는 일방향이다.
requires: [one-way-function, adversary-with-queries, computational-indistinguishability, boolean-circuit]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "9.3절, Definition 38, Exercise 12, p. 54; 10.1절, Theorem 47 과 증명, p. 63–65; 20.3절, Theorem 84 의 증명, p. 136–137"
    checked: original
    note: "Definition 38 은 순열에 대한 정의이고 이 항목은 아무 함수와 함수족에 대하여 정의한다. (1)의 (i)과 (ii)의 증명은 Theorem 47 과 Theorem 84 의 증명처럼 글자 하나를 추측해 넣고 판별자의 답을 보아 추측을 지키거나 뒤집는다. 이 항목은 추측한 글자를 조언으로 고정해 게이트를 한 개만 더 쓴다. (2)는 Exercise 12 의 내용으로, 그 문제는 순열에서 크기를 r 만큼만 줄여 적는다. 이 항목은 답을 확인하고 고르는 게이트까지 센다. (2)의 결론, 곧 계산할 수 있는 하드코어 비트가 있는 순열은 일방향이라는 문장이 p. 54 에 있다. '정해 둔 한 자리가 하드코어 비트라는 보장은 없다'와 달리, 지수함수 Exp 가 일방향이면 입력의 모든 자리가 하드코어라는 것도 p. 54 에 증명 없이 적혀 있다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_11_concrete_pkc.md:341–346 (#HCPdef)"
    checked: original
    note: "공개 열쇠 암호를 만들려고 하드코어 함수를 정의한다. 출력이 여러 글자인 함수를 다루고, 고르게 뽑은 단어와 구별할 수 없다는 꼴로 적는다. 한 글자일 때 이 꼴과 맞히는 꼴을 잇는 것이 (1)이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
질문 없는 공격자와 그 출력 $\mathcal{A}(y)$, 일방향 함수, 열쇠와 함수족은 [[one-way-function|일방향 함수]]의 것이고, 조언과 판별자, 유한 확률공간은 [[adversary-with-queries|공격자와 응답자]], $\approx_{s,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]]의 것이다. 글자 $z \in \{0, 1\}$에 대하여 $\neg z = 1 - z$이다. $m, n \ge 1$과 $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다.

**하드코어 비트.** $f : \{0, 1\}^n \to \{0, 1\}^m$과 $B : \{0, 1\}^n \to \{0, 1\}$이 함수이고 $X$가 $\{0, 1\}^n$ 위의 균등 분포를 따른다고 하자. $f(X)$를 받아 한 글자를 내는, 크기가 $s$ 이하인 모든 질문 없는 공격자 $\mathcal{A}$에서
$$
P\bigl(\mathcal{A}(f(X)) = B(X)\bigr) \le \frac{1}{2} + \varepsilon
$$
이면 $B$를 $f$의 **$(s, \varepsilon)$-하드코어 비트**(hard-core predicate)라 한다.

$(f_k)_{k \in \mathcal{K}}$, $D_k$, $K$, $X$가 일방향 함수족의 정의에서와 같고 $k \in \mathcal{K}$마다 함수 $B_k : D_k \to \{0, 1\}$이 정해져 있을 때는, $K f_K(X)$를 받는 크기 $s$ 이하의 모든 질문 없는 공격자가 $B_K(X)$를 맞힐 확률이 $\frac{1}{2} + \varepsilon$ 이하이면 $(B_k)$를 $(f_k)$의 $K$에 대한 $(s, \varepsilon)$-하드코어 비트라 한다.

다음이 성립한다.

1. (한 글자를 맞히기와 구별하기) 한 유한 확률공간 위에 $\{0, 1\}^m$에 값을 갖는 $Y$와 $\{0, 1\}$에 값을 갖는 $Z$, $U$가 있고, $U$는 $\{0, 1\}$ 위의 균등 분포를 따르며 $YZ$와 독립이라 하자.
   - (i) 크기가 $s + 1$ 이하인 모든 질문 없는 공격자 $\mathcal{A}$에서 $P(\mathcal{A}(Y) = Z) \le \frac{1}{2} + \varepsilon$이면
     $$
     \begin{aligned}
     YZ &\approx_{s,\,2\varepsilon} Y\,\neg Z, \\
     YZ &\approx_{s,\,\varepsilon} YU
     \end{aligned}
     $$
     이다.
   - (ii) 거꾸로 $YZ \approx_{s+5,\,2\varepsilon} Y\,\neg Z$이거나 $YZ \approx_{s+5,\,\varepsilon} YU$이면, 크기가 $s$ 이하인 모든 질문 없는 공격자 $\mathcal{A}$에서 $P(\mathcal{A}(Y) = Z) \le \frac{1}{2} + \varepsilon$이다.

   특히 $B$가 $f$의 $(s + 1, \varepsilon)$-하드코어 비트이면 $Y = f(X)$, $Z = B(X)$에 (i)을 쓸 수 있고, 함수족에서는 $Y = K f_K(X)$, $Z = B_K(X)$에 쓸 수 있다.
2. (단사 함수) $f$가 단사이고, $f$와 $B$를 계산하는 크기가 각각 $r_f$, $r_B$인 회로가 있다고 하자. $B$가 $f$의 $(s + r_f + r_B + 5m + 2,\ \varepsilon)$-하드코어 비트이면 $f$는 $(s, 2\varepsilon)$-일방향이다.
3. (단사가 아닌 함수) $n \ge 2$이고 $f(x) = x(2) \cdots x(n)$, $B(x) = x(1)$이면, $B$는 모든 $s$에서 $f$의 $(s, 0)$-하드코어 비트이다. 그러나 $f$는 크기 $0$인 질문 없는 공격자가 확률 $1$로 거꾸로 푼다.
4. (치우침) $B$가 $f$의 $(0, \varepsilon)$-하드코어 비트이면 $\bigl|P(B(X) = 1) - \frac{1}{2}\bigr| \le \varepsilon$이다.
:::

:::english
Adversaries without queries and their outputs $\mathcal{A}(y)$, one-way functions, keys and families of functions are as in "one-way functions"; advice, distinguishers and finite probability spaces as in "adversaries and responders"; $\approx_{s,\varepsilon}$ as in "computational indistinguishability". For a letter $z \in \{0, 1\}$ put $\neg z = 1 - z$. Here $m, n \ge 1$ and $s \ge 0$ are integers and $\varepsilon \ge 0$ is a real number.

**Hard-core predicates.** Let $f : \{0, 1\}^n \to \{0, 1\}^m$ and $B : \{0, 1\}^n \to \{0, 1\}$ be functions and let $X$ be uniformly distributed on $\{0, 1\}^n$. If
$$
P\bigl(\mathcal{A}(f(X)) = B(X)\bigr) \le \frac{1}{2} + \varepsilon
$$
for every adversary $\mathcal{A}$ without queries of size at most $s$ that receives $f(X)$ and outputs one letter, then $B$ is called an **$(s, \varepsilon)$-hard-core predicate** of $f$.

If $(f_k)_{k \in \mathcal{K}}$, $D_k$, $K$, $X$ are as in the definition of a one-way family and a function $B_k : D_k \to \{0, 1\}$ is given for each $k \in \mathcal{K}$, then $(B_k)$ is called an $(s, \varepsilon)$-hard-core predicate of $(f_k)$ with respect to $K$ if every adversary without queries of size at most $s$ that receives $K f_K(X)$ guesses $B_K(X)$ with probability at most $\frac{1}{2} + \varepsilon$.

The following hold.

1. (Guessing a letter and distinguishing) On one finite probability space let $Y$ have values in $\{0, 1\}^m$ and $Z$, $U$ have values in $\{0, 1\}$, where $U$ is uniformly distributed on $\{0, 1\}$ and independent of $YZ$.
   - (i) If $P(\mathcal{A}(Y) = Z) \le \frac{1}{2} + \varepsilon$ for every adversary $\mathcal{A}$ without queries of size at most $s + 1$, then
     $$
     \begin{aligned}
     YZ &\approx_{s,\,2\varepsilon} Y\,\neg Z, \\
     YZ &\approx_{s,\,\varepsilon} YU.
     \end{aligned}
     $$
   - (ii) Conversely, if $YZ \approx_{s+5,\,2\varepsilon} Y\,\neg Z$ or $YZ \approx_{s+5,\,\varepsilon} YU$, then $P(\mathcal{A}(Y) = Z) \le \frac{1}{2} + \varepsilon$ for every adversary $\mathcal{A}$ without queries of size at most $s$.

   In particular, if $B$ is an $(s + 1, \varepsilon)$-hard-core predicate of $f$, then (i) applies to $Y = f(X)$, $Z = B(X)$, and for families it applies to $Y = K f_K(X)$, $Z = B_K(X)$.
2. (Injective functions) Let $f$ be injective, and suppose that $f$ and $B$ are computed by circuits of sizes $r_f$ and $r_B$. If $B$ is an $(s + r_f + r_B + 5m + 2,\ \varepsilon)$-hard-core predicate of $f$, then $f$ is $(s, 2\varepsilon)$-one-way.
3. (Functions that are not injective) If $n \ge 2$, $f(x) = x(2) \cdots x(n)$ and $B(x) = x(1)$, then $B$ is an $(s, 0)$-hard-core predicate of $f$ for every $s$. Yet an adversary without queries of size $0$ inverts $f$ with probability $1$.
4. (Bias) If $B$ is a $(0, \varepsilon)$-hard-core predicate of $f$, then $\bigl|P(B(X) = 1) - \frac{1}{2}\bigr| \le \varepsilon$.
:::

## 직관

일방향 함수는 입력 전체를 되찾기 어렵다는 약속일 뿐입니다. 입력의 앞 절반이 출력에 그대로 드러나도 일방향일 수 있습니다. 그런데 암호로 쓰려면 "조금도 새지 않는 한 글자"가 필요합니다. 하드코어 비트가 그런 글자입니다. $x$를 아는 사람은 $B(x)$를 바로 계산하지만, $f(x)$만 본 사람은 동전을 던지는 것보다 $\varepsilon$ 넘게 잘 맞히지 못합니다.

봉투에 비친 글자를 읽는 일에 빗대어 봅시다. 봉투 겉면이 $f(x)$이고 속에 적힌 한 글자가 $B(x)$입니다. (1)은 "속의 글자를 맞힐 수 있다"와 "속의 글자가 진짜인지 바꿔치기한 것인지 알아챌 수 있다"가 같은 능력이라고 말합니다. 바꿔치기를 알아채는 사람은 글자 하나를 넣어 보이고 그 사람의 반응을 물어 맞힐 수 있고, 글자를 맞히는 사람은 자기가 맞힌 글자와 견주어 바꿔치기를 알아챕니다.

뒤집은 글자 $\neg Z$와 견줄 때는 $2\varepsilon$, 고른 글자 $U$와 견줄 때는 $\varepsilon$인 까닭은 간단합니다. $U$는 절반의 경우에 $Z$와 같으므로, $U$와의 차이는 $\neg Z$와의 차이의 절반입니다.

(2)와 (3)은 하드코어 비트가 있다고 해서 함수가 꼭 어렵지는 않다는 것을 말합니다. $f$가 단사이면 $f(x)$가 $B(x)$를 이미 정합니다. 그런데도 맞히기 어렵다면 계산이 어려운 것입니다. 단사가 아니면 $B(x)$에 관한 정보가 $f(x)$에 아예 없을 수 있고, 그때는 계산의 어려움과 관계없이 맞힐 수 없습니다.

## 성질의 증명

:::idea
판별자 $D$에게 $y$와 추측 $\beta$를 넣어, $D$가 $1$을 내면 추측을 지키고 $0$을 내면 추측을 뒤집는다. 두 추측 $\beta = 0, 1$에서 성공할 확률의 합이 정확히 $1$ 더하기 $D$의 이점이다.
:::

:::hint
$D(y1)$, $D(y0)$의 네 가지 값과 $z$의 두 가지 값을 모두 적어 보라. 두 추측 가운데 몇 개가 $z$를 맞히는가?
:::

:::proof
공격자와 응답자의 번호는 "AD"를 붙여 인용한다. 참이면 $1$, 거짓이면 $0$인 수를 대괄호 $[\ \cdot\ ]$로 적는다.

**(1)의 (i)** $D$가 $\{0, 1\}^{m+1}$의 단어를 읽는 크기 $s$ 이하의 판별자라 하고
$$
\begin{aligned}
a &= P(D(YZ) = 1), \\
b &= P(D(Y\,\neg Z) = 1)
\end{aligned}
$$
로 둔다. $\mathcal{A}_1(y) = D(y1)$, $\mathcal{A}_0(y) = \neg D(y0)$으로 정하면, $\mathcal{A}_1$은 마지막 글자를 조언에 넣은 것이고 $\mathcal{A}_0$은 거기에 NOT 게이트 하나를 더한 것이므로 둘 다 크기가 $s + 1$ 이하인 질문 없는 공격자이다.

$y$와 $z$를 정하자. $z = 1$이면
$$
\begin{aligned}
&[\mathcal{A}_1(y) = z] + [\mathcal{A}_0(y) = z] \\
&\quad = D(y1) + (1 - D(y0))
\end{aligned}
$$
이고, $z = 0$이면
$$
\begin{aligned}
&[\mathcal{A}_1(y) = z] + [\mathcal{A}_0(y) = z] \\
&\quad = (1 - D(y1)) + D(y0)
\end{aligned}
$$
이다. 어느 쪽이든 $1 + D(yz) - D(y\,\neg z)$이다. $y = Y$, $z = Z$로 두고 확률로 평균하면
$$
\begin{aligned}
&P(\mathcal{A}_1(Y) = Z) + P(\mathcal{A}_0(Y) = Z) \\
&\quad = 1 + a - b
\end{aligned}
$$
이다. 가정에 의해 왼쪽은 $1 + 2\varepsilon$ 이하이므로 $a - b \le 2\varepsilon$이다.

$D$ 대신 $\neg D$를 쓴 두 공격자 $\mathcal{A}_1'(y) = \neg D(y1)$, $\mathcal{A}_0'(y) = \neg\neg D(y0) = D(y0)$도 크기가 $s + 1$ 이하이다. 같은 계산에서 $a$, $b$가 $1 - a$, $1 - b$로 바뀌므로 두 확률의 합은 $1 + b - a$이고, $b - a \le 2\varepsilon$이다. 그러므로 $|a - b| \le 2\varepsilon$이고 첫째 관계가 성립한다.

$U$는 $YZ$와 독립이고 $\{0, 1\}$에서 고르다. 따라서 $U = Z$인 것과 $U = \neg Z$인 것의 확률은 $YZ$의 값이 무엇이든 $\frac{1}{2}$씩이고
$$
P(D(YU) = 1) = \frac{a + b}{2}
$$
이다. 그러므로 $a - \frac{a + b}{2} = \frac{a - b}{2}$의 절댓값은 $\varepsilon$ 이하이고 둘째 관계가 성립한다.

**(1)의 (ii)** $\mathcal{A}$가 크기 $s$ 이하의 질문 없는 공격자이고 $g = P(\mathcal{A}(Y) = Z)$라 하자. $D(yz) = [\mathcal{A}(y) = z]$는 AD (4)의 $n = 1$일 때의 $x = y$ 줄에 의해 크기가 $s + 5$ 이하인 판별자이다. $P(D(YZ) = 1) = g$이고 $P(D(Y\,\neg Z) = 1) = 1 - g$이며, 위와 같이 $P(D(YU) = 1) = \frac{1}{2}$이다. 첫째 가정에서는 $2g - 1 \le 2\varepsilon$, 둘째 가정에서는 $g - \frac{1}{2} \le \varepsilon$을 얻는다. 어느 쪽이든 $g \le \frac{1}{2} + \varepsilon$이다.

**(2)** $\mathcal{A}$가 $f(X)$를 받는 크기 $s$ 이하의 질문 없는 공격자이고 거꾸로 푸는 확률이 $\delta$라 하자. $\beta \in \{0, 1\}$에 대하여 공격자 $\mathcal{P}_\beta$는 $y$를 받아 $x' = \mathcal{A}(y)$를 구하고, $c = [f(x') = y]$와 $e = B(x')$을 구한 뒤 $c = 1$이면 $e$, $c = 0$이면 $\beta$를 낸다. $\beta = 0$이면 답은 $c \wedge e$이고 $\beta = 1$이면 $(\neg c) \vee e$이므로 마지막 단계는 게이트 $2$개 이하로 된다. AD (4)에 의해 $c$를 구하는 데 $r_f + 5m$개, $e$를 구하는 데 $r_B$개 이하가 들므로 $\mathcal{P}_\beta$의 크기는 $s + r_f + r_B + 5m + 2$ 이하이다.

$y = f(X)$일 때 $c = 1$이면 $f(x') = f(X)$이고, $f$가 단사이므로 $x' = X$여서 $e = B(X)$이다. 곧 $\mathcal{P}_0$과 $\mathcal{P}_1$이 모두 맞힌다. $c = 0$이면 둘 가운데 정확히 하나가 맞힌다. $P(c = 1) = \delta$이므로 두 공격자가 맞힐 확률의 합은 $2\delta + (1 - \delta) = 1 + \delta$이다. 가정에 의해 이 합은 $1 + 2\varepsilon$ 이하이므로 $\delta \le 2\varepsilon$이다.

**(3)** $X$가 고르므로 $X(1)$은 $X(2) \cdots X(n) = f(X)$와 독립이고 $\{0, 1\}$ 위의 균등 분포를 따른다. 그래서 크기가 얼마이든 질문 없는 공격자 $\mathcal{A}$에서 $P(\mathcal{A}(f(X)) = X(1)) = \frac{1}{2}$이다. 한편 $y$를 받아 $0y$를 내는 공격자는 크기가 $0$이고 $f(0y) = y$이다.

**(4)** 늘 $1$을 내는 공격자와 늘 $0$을 내는 공격자는 조언의 글자를 그대로 내므로 크기가 $0$이다. 이 둘이 맞힐 확률은 $P(B(X) = 1)$과 $1 - P(B(X) = 1)$이고, 둘 다 $\frac{1}{2} + \varepsilon$ 이하이다.
:::

## 예시와 반례

:::example[드러난 글자와 섞은 글자]
$n = 2$, $m = 1$이고 $f(x) = x(1)$이라 합시다. $B(x) = x(1) \oplus x(2)$이면 $B$는 모든 $s$에서 $f$의 $(s, 0)$-하드코어 비트입니다. $x(1)$을 알아도 $x(2)$가 고르므로 $B(x)$의 두 값은 똑같이 $\frac{1}{2}$의 확률로 나옵니다. 반면 $B'(x) = x(1)$은 받은 글자를 그대로 내면 언제나 맞으므로, $\varepsilon < \frac{1}{2}$인 어떤 $\varepsilon$에서도 $(0, \varepsilon)$-하드코어 비트가 아닙니다.
:::

:::example[큰 공격자 앞에서는 단사 함수의 하드코어 비트가 없다]
$f : \{0, 1\}^n \to \{0, 1\}^m$이 단사이면 $f(x)$에 $B(x)$를 대응시키는 함수가 있습니다. $f$의 값이 아닌 단어에서는 $0$으로 둡니다. [[boolean-circuit|불 회로]]의 (4)에 의해 이 함수는 크기 $5 \cdot 2^m - 4$인 회로로 계산되고 언제나 $B(X)$를 맞힙니다. 그래서 $s \ge 5 \cdot 2^m - 4$이면 $f$의 $(s, \varepsilon)$-하드코어 비트는 $\varepsilon \ge \frac{1}{2}$일 때만 있습니다. $\varepsilon \ge \frac{1}{2}$이면 정의의 조건은 늘 성립합니다.
:::

:::counterexample[정해 둔 한 자리가 하드코어 비트라는 보장은 없다]
$g : \{0, 1\}^n \to \{0, 1\}^m$이 $(s, \varepsilon)$-일방향이라 하고, $x \in \{0, 1\}^n$, $u \in \{0, 1\}$에서 $f(xu) = g(x)u$라 합시다. [[one-way-function|일방향 함수]]의 (3)에 의해 $f$도 $(s, \varepsilon)$-일방향입니다. 그러나 입력의 마지막 글자는 출력의 마지막 글자로 그대로 드러납니다. 크기 $0$인 공격자가 언제나 맞히므로, 일방향이라는 것만으로는 마지막 자리가 하드코어 비트라고 말할 수 없습니다.
:::

## 확인 질문

:::check[$B(X)$가 $1$일 확률이 $\frac{3}{4}$이면 $B$는 어떤 $\varepsilon$에서 하드코어 비트가 될 수 있나요?]
(4)에 의해 $\varepsilon \ge \frac{3}{4} - \frac{1}{2} = \frac{1}{4}$이어야 합니다. 늘 $1$이라고만 답해도 $\frac{3}{4}$의 확률로 맞기 때문입니다. 예를 들어 $B(x) = x(1) \vee x(2)$가 그렇습니다.
:::

:::check[크기 $s$인 판별자 $D$가 $P(D(YZ) = 1) = 0.7$, $P(D(YU) = 1) = 0.6$을 만족합니다. $Z$를 얼마의 확률로 맞힐 수 있나요?]
$P(D(YU) = 1)$은 $P(D(YZ) = 1)$과 $P(D(Y\,\neg Z) = 1)$의 평균이므로 $P(D(Y\,\neg Z) = 1) = 0.5$입니다. 증명의 등식에서 두 공격자가 맞힐 확률의 합은 $1 + 0.7 - 0.5 = 1.2$입니다. 그러므로 둘 가운데 하나는 $0.6$ 이상의 확률로 맞히고, 그 크기는 $s + 1$ 이하입니다.
:::
