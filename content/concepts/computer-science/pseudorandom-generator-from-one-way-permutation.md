---
title: 일방향 순열로 만든 의사난수 생성기
title_en: Pseudorandom Generators from One-Way Permutations
aliases: [블룸–미칼리 생성기, 야오의 생성기, 하드코어 비트로 만든 의사난수 생성기, Blum-Micali generator, Yao's generator, PRG from a one-way permutation]
kind: theorem
field: computer-science
msc: ["94A60", "68Q17"]
level: undergrad
summary: 순열 f 와 그 하드코어 비트 B 에서 f(x)B(x) 가 한 글자 긴 의사난수 생성기임을 증명한다. f 를 되풀이하며 B 의 값을 한 글자씩 내면 원하는 만큼 늘릴 수 있고, 골드라이히–레빈 정리를 합치면 일방향 순열 하나에서 의사난수 생성기가 나온다. 크기와 오차를 끝까지 수로 적고, f 가 순열이 아니면 실패하는 예를 든다.
requires: [pseudorandom-generator, one-way-function, hard-core-predicate, adversary-with-queries, goldreich-levin-theorem, length-extension-of-pseudorandom-generators]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "10.1절, Theorem 46, Theorem 47, p. 63 과 그 증명, p. 64–65; Theorem 48, p. 65–67"
    checked: original
    note: "(1)은 Theorem 47, (2)는 Theorem 48 의 구성이다. 이 항목은 (1)을 하드코어 비트 항목에서 증명한, 맞히기와 구별하기의 관계에서 곧바로 얻고, (2)를 출력 늘리기 항목에서 얻는다. (1)의 출력은 원문에서 하드코어 비트가 앞에 오고, 여기서는 뒤에 온다. (4)처럼 순열이 아닌 함수의 값이 늘 0 으로 시작할 수 있다는 말이 p. 64 에 있다. (3)은 Theorem 46 과 Theorem 48 을 이은 것이고, x, r 를 ⟨x, r⟩, f(x), r 로 보내는 생성기도 p. 64 에 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$(s, \varepsilon)$-의사난수 생성기는 [[pseudorandom-generator|의사난수 생성기]], 일방향 순열과 질문 없는 공격자는 [[one-way-function|일방향 함수]], 하드코어 비트는 [[hard-core-predicate|하드코어 비트]], 크기는 [[adversary-with-queries|공격자와 응답자]]의 것이다. $n, m \ge 1$과 $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이다. $f : \{0, 1\}^n \to \{0, 1\}^n$은 전단사이고 $B : \{0, 1\}^n \to \{0, 1\}$은 함수이다. $f^0(x) = x$, $f^{i+1}(x) = f(f^i(x))$로 둔다. 다음이 성립한다.

1. (한 글자 늘리기) $B$가 $f$의 $(s + 1, \varepsilon)$-하드코어 비트이면
   $$
   G(x) = f(x)B(x)
   $$
   로 정한 $G : \{0, 1\}^n \to \{0, 1\}^{n+1}$은 $(s, \varepsilon)$-의사난수 생성기이다.
2. ($m$글자 늘리기) $f$와 $B$를 계산하는 회로가 있고 그 크기의 합이 $r$이라 하자. $B$가 $f$의 $(s + (m - 1)r + 1,\ \varepsilon)$-하드코어 비트이면
   $$
   \begin{aligned}
   G_m(x) = {}&B(x)\,B(f(x)) \cdots \\
   &B(f^{m-1}(x))\,f^m(x)
   \end{aligned}
   $$
   로 정한 $G_m : \{0, 1\}^n \to \{0, 1\}^{n+m}$은 $(s, m\varepsilon)$-의사난수 생성기이다.
3. (일방향 순열에서) $f$를 계산하는 크기 $r_f$인 회로가 있다고 하자. $0 < \varepsilon \le \frac{1}{2}$이고 $T$가 [[goldreich-levin-theorem|골드라이히–레빈 정리]]의 (3)의 수라 하고
   $$
   \begin{aligned}
   s_1 = {}&s + 1 \\
   &+ (m - 1)(r_f + 5n - 4)
   \end{aligned}
   $$
   로 두자. $\varepsilon' \le \varepsilon^3/(9n)$이고 $f$가 $(nT(s_1 + T), \varepsilon')$-일방향 순열이면, $f'(xu) = f(x)u$와 $B'(xu) = \langle x, u \rangle$으로 (2)와 같이 만든
   $$
   G_m' : \{0, 1\}^{2n} \to \{0, 1\}^{2n+m}
   $$
   은 $(s, m\varepsilon)$-의사난수 생성기이다.
4. (순열이 아니면) $n \ge 1$, $l \ge 1$이고 $g : \{0, 1\}^n \to \{0, 1\}^l$과 $B$가 함수이며 $\hat{g}(x) = 0g(x)$라 하자. $B$가 $g$의 $(s, \varepsilon)$-하드코어 비트이면 $\hat{g}$의 $(s, \varepsilon)$-하드코어 비트이기도 하다. 그러나 $X$가 $\{0, 1\}^n$ 위의 균등 분포를 따를 때, 크기 $0$인 판별자가 $\hat{g}(X)B(X)$와 $\{0, 1\}^{l+2}$에서 고르게 뽑은 단어를 이점 $\frac{1}{2}$로 구별한다.
:::

:::english
An $(s, \varepsilon)$-pseudorandom generator is as in "pseudorandom generators", one-way permutations and adversaries without queries as in "one-way functions", hard-core predicates as in "hard-core predicates", size as in "adversaries and responders". Here $n, m \ge 1$ and $s \ge 0$ are integers and $\varepsilon \ge 0$ is a real number. The function $f : \{0, 1\}^n \to \{0, 1\}^n$ is a bijection and $B : \{0, 1\}^n \to \{0, 1\}$ is a function. Put $f^0(x) = x$ and $f^{i+1}(x) = f(f^i(x))$. The following hold.

1. (One more letter) If $B$ is an $(s + 1, \varepsilon)$-hard-core predicate of $f$, then $G : \{0, 1\}^n \to \{0, 1\}^{n+1}$ defined by
   $$
   G(x) = f(x)B(x)
   $$
   is an $(s, \varepsilon)$-pseudorandom generator.
2. ($m$ more letters) Suppose there are circuits computing $f$ and $B$ whose sizes add up to $r$. If $B$ is an $(s + (m - 1)r + 1,\ \varepsilon)$-hard-core predicate of $f$, then $G_m : \{0, 1\}^n \to \{0, 1\}^{n+m}$ defined by
   $$
   \begin{aligned}
   G_m(x) = {}&B(x)\,B(f(x)) \cdots \\
   &B(f^{m-1}(x))\,f^m(x)
   \end{aligned}
   $$
   is an $(s, m\varepsilon)$-pseudorandom generator.
3. (From a one-way permutation) Suppose there is a circuit of size $r_f$ computing $f$. Let $0 < \varepsilon \le \frac{1}{2}$, let $T$ be the number in (3) of the Goldreich–Levin theorem, and put
   $$
   \begin{aligned}
   s_1 = {}&s + 1 \\
   &+ (m - 1)(r_f + 5n - 4).
   \end{aligned}
   $$
   If $\varepsilon' \le \varepsilon^3/(9n)$ and $f$ is an $(nT(s_1 + T), \varepsilon')$-one-way permutation, then
   $$
   G_m' : \{0, 1\}^{2n} \to \{0, 1\}^{2n+m},
   $$
   built as in (2) from $f'(xu) = f(x)u$ and $B'(xu) = \langle x, u \rangle$, is an $(s, m\varepsilon)$-pseudorandom generator.
4. (If the function is not a permutation) Let $n \ge 1$, $l \ge 1$, let $g : \{0, 1\}^n \to \{0, 1\}^l$ and $B$ be functions, and put $\hat{g}(x) = 0g(x)$. If $B$ is an $(s, \varepsilon)$-hard-core predicate of $g$, it is also an $(s, \varepsilon)$-hard-core predicate of $\hat{g}$. Yet, for $X$ uniformly distributed on $\{0, 1\}^n$, a distinguisher of size $0$ distinguishes $\hat{g}(X)B(X)$ from a uniformly chosen word of $\{0, 1\}^{l+2}$ with advantage $\frac{1}{2}$.
:::

## 직관

의사난수 생성기는 짧은 고른 단어를 긴 단어로 늘이면서 고른 것처럼 보이게 하는 장치입니다. 한 글자만 늘이면 나머지는 되풀이로 해결됩니다. 그 한 글자가 어디서 나올까요?

$f$가 순열이면 $f(x)$는 $x$만큼 고릅니다. $n$글자를 넣어 고른 $n$글자를 얻었으니 여기까지는 늘어난 것이 없습니다. 여기에 $B(x)$를 붙입니다. $f(x)$가 $x$를 정하므로 $B(x)$도 $f(x)$로 정해지고, 정보로 따지면 새로운 것이 없습니다. 그러나 계산에 한계가 있는 사람에게 $B(x)$는 새로 던진 동전과 구별되지 않습니다. 하드코어 비트의 뜻이 바로 그것입니다.

$m$글자를 얻으려면 이 걸음을 되풀이합니다. $x$에서 $B(x)$를 내보내고 $f(x)$로 옮겨 가고, 거기서 다시 $B(f(x))$를 내보냅니다. 마지막 자리 $f^m(x)$는 그대로 내도 됩니다. 걸음마다 오차 $\varepsilon$이 하나씩 쌓여 $m\varepsilon$이 됩니다.

(3)은 [[goldreich-levin-theorem|골드라이히–레빈 정리]]를 앞에 붙인 것입니다. 하드코어 비트를 모르는 일방향 순열에서도 $u$를 함께 들고 다니면 $\langle x, u \rangle$이 그 구실을 합니다. $u$는 바뀌지 않고 끝에 그대로 나오므로, 내보내는 글자는 $\langle x, u \rangle$, $\langle f(x), u \rangle$, $\langle f^2(x), u \rangle$, …입니다.

이 정리는 "일방향 순열이 있으면 의사난수 생성기가 있다"는 말이고, 일방향 순열이 있다는 말은 아닙니다.

## 증명

:::idea
$f$가 순열이면 $f(X)$는 고르다. 그러므로 $f(X)U$는 고른 $n + 1$글자이고, 하드코어 비트의 성질은 $f(X)B(X)$와 $f(X)U$를 구별할 수 없다는 말이다.
:::

:::proof
**(1)** $X$가 $\{0, 1\}^n$ 위의, $U$가 $\{0, 1\}$ 위의 균등 분포를 따르고 서로 독립이라 하자. $U$는 $f(X)B(X)$와도 독립이다. [[hard-core-predicate|하드코어 비트]]의 (1)의 (i)을 $Y = f(X)$, $Z = B(X)$에 쓰면
$$
f(X)B(X) \approx_{s,\,\varepsilon} f(X)U
$$
이다. $f$가 전단사이므로 $f(X)$는 $\{0, 1\}^n$ 위의 균등 분포를 따르고, $U$와 독립이므로 $f(X)U$는 $\{0, 1\}^{n+1}$ 위의 균등 분포를 따른다. 그러므로 $G$는 $(s, \varepsilon)$-의사난수 생성기이다.

**(2)** (1)을 $s + (m - 1)r$에 쓰면 $G$는 $(s + (m - 1)r, \varepsilon)$-의사난수 생성기이고, 크기 $r$인 회로로 계산된다. $x_0 = x$에서 시작해 $1 \le i \le m$에서 $x_i b_i = G(x_{i-1})$로 두면 $x_i = f^i(x)$이고 $b_i = B(f^{i-1}(x))$이므로
$$
b_1 \cdots b_m x_m = G_m(x)
$$
이다. [[length-extension-of-pseudorandom-generators|의사난수 생성기의 출력 늘리기]]의 (2)에 의해 $G_m = G^{(m)}$은 $(s, m\varepsilon)$-의사난수 생성기이다.

**(3)** $s_1$은 $r = r_f + 5n - 4$일 때 (2)의 가정에 나오는 크기이다. [[goldreich-levin-theorem|골드라이히–레빈 정리]]의 (4)에 의해 $f'$은 $\{0, 1\}^{2n}$의 순열이고 $B'$은 $f'$의 $(s_1, \varepsilon)$-하드코어 비트이다. $f'$은 $u$를 그대로 내므로 크기 $r_f$인 회로로 계산되고, $B'$은 같은 정리의 (1)에 의해 크기 $5n - 4$인 회로로 계산된다. $n$ 대신 $2n$, $f$와 $B$ 대신 $f'$과 $B'$으로 (2)를 쓴다.

**(4)** $\hat{g}(X)$를 받는 질문 없는 공격자의 첫 입력에 조언의 글자 $0$을 넣으면, $g(X)$를 받아 같은 답을 내는 크기가 같은 공격자가 된다. 그러므로 $\hat{g}(X)$를 받아 $B(X)$를 맞히는 확률은 $g(X)$를 받는 어떤 크기 $s$ 이하의 공격자가 $B(X)$를 맞히는 확률과 같고, $\frac{1}{2} + \varepsilon$ 이하이다. 첫 글자를 그대로 내는 판별자는 게이트가 없고, $\hat{g}(X)B(X)$에서 $1$을 낼 확률이 $0$, 고르게 뽑은 단어에서 $1$을 낼 확률이 $\frac{1}{2}$이다.
:::

## 예시와 반례

:::example[세 글자를 늘리는 구성]
$m = 3$이면 $G_3(x) = B(x)B(f(x))B(f^2(x))f^3(x)$입니다. $f$를 세 번, $B$를 세 번 계산합니다. 되풀이의 어느 자리에서도 앞의 $x$나 $f(x)$를 밖으로 내지 않습니다. $f(x)$를 함께 내면 $B(f(x))$와 $f^3(x)$는 누구나 계산할 수 있어 새 글자가 되지 못합니다.
:::

:::example[수로 본 (3)의 비용]
$n = 1000$, $m = 1$, $\varepsilon = \frac{1}{100}$이라 합시다. $2n/\varepsilon^2 = 2 \cdot 10^7$이고 $2^{24} - 1 = 16777215 < 2 \cdot 10^7 \le 2^{25} - 1 = 33554431$이므로 $T = 33554431$입니다. $G_1'$이 $(s, \frac{1}{100})$-의사난수 생성기라는 것을 얻으려면, $f$가 크기 $1000\,T(s + 1 + T)$까지의 공격자에 대하여 $\varepsilon' \le \frac{10^{-6}}{9000}$으로 일방향이어야 합니다. 정리가 요구하는 어려움은 얻는 어려움보다 훨씬 큽니다.
:::

:::counterexample[하드코어 비트가 없는 글자를 붙이면]
$f$가 $\{0, 1\}^n$의 순열이고 $B(x)$가 $f(x)$의 첫 글자이면, $G(x) = f(x)B(x)$의 첫 글자와 마지막 글자는 늘 같습니다. 고른 단어에서 둘이 같을 확률은 $\frac{1}{2}$이므로, 두 글자를 견주는 크기 $5$ 이하의 판별자의 이점이 $\frac{1}{2}$입니다. $f$가 아무리 거꾸로 풀기 어려워도 마찬가지입니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $f$가 순열이라는 가정은 어디에 쓰였나요?]
$f(X)$가 고르다는 데에만 쓰였습니다. $f$가 순열이 아니어도 $f(X)B(X) \approx_{s,\varepsilon} f(X)U$는 성립합니다. 그러나 $f(X)$ 자체가 고르지 않으면 $f(X)U$가 고른 단어와 구별될 수 있고, (4)가 그 예입니다.
:::

:::check[$m = 1$이면 (2)는 (1)과 같은 말인가요?]
$G_1(x) = B(x)f(x)$이고 $G(x) = f(x)B(x)$이므로 글자의 차례만 다릅니다. 필요한 크기는 $s + 0 \cdot r + 1 = s + 1$이고 오차는 $\varepsilon$으로 (1)과 같습니다. 글자의 차례를 바꾸는 데에는 게이트가 들지 않습니다.
:::
