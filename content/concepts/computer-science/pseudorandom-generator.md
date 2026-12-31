---
title: 의사난수 생성기
title_en: Pseudorandom Generators
aliases: [의사 난수 생성기, 유사난수 생성기, 씨앗, PRG, pseudorandom generator, seed, stretch]
kind: definition
field: computer-science
msc: ["94A60", "68Q06"]
level: undergrad
summary: 짧은 씨앗을 긴 단어로 늘이면서, 정해진 크기의 회로가 그 출력을 고르게 뽑은 단어와 구별하지 못하는 함수를 의사난수 생성기라 한다. 씨앗을 다 해 보는 큰 회로와 씨앗 하나를 찍어 보는 작은 회로가 주는 피할 수 없는 한계를 계산하고, 선형인 함수가 생성기가 되지 못한다는 것을 증명한다.
requires: [adversary-with-queries, computational-indistinguishability, negligible-function, boolean-circuit, polynomial-time-function, uniform-distribution, random-variable-and-its-distribution, number-of-functions, pigeonhole-principle, order-properties-of-reals]
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "3.1절 Pseudorandom Generators And One-Time Encryption 의 Definition 14, p. 15–16; Lemma 15 와 그 증명, Exercise 4, p. 16"
    checked: original
    note: "Lemma 15 는 (2)의 방법으로, 이점이 2^{-k-1} 이면 출력이 씨앗보다 두 글자 이상 길 수 없다는 꼴이다. 이 항목은 출력의 처음 k+1 글자만 견주어 출력의 길이에 관계없는 크기로 적는다. Exercise 4 는 크기를 이점으로 나눈 값이 m·2^k 의 상수 배 이하라는 것으로, (1)과 (2)의 공격을 함께 어림하는 꼴이다. 예 '한계에 수를 넣어 보기'의 씨앗의 길이 128, 크기 2^60, 이점 2^(−40)은 출처가 드는 값이다. (1)과 (3)의 크기는 이 항목이 계산했다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "#prgdefconcrete 와 #prgdef, lec_03_pseudorandom-generators.md:51–75; #breakprglem, lec_03_pseudorandom-generators.md:96–107; #cointossingphonerm, lec_03_pseudorandom-generators.md:280; Attempt 1: The linear checksum / linear feedback shift register (LFSR), lec_03_pseudorandom-generators.md:316–357"
    checked: original
    note: "구체적인 정의와 점근적인 정의를 차례로 둔다. 구체적인 정의의 부등호는 < 이고, 이 항목은 ≤ 를 쓴다. (1)의 방법은 #breakprglem 의 증명과 같고, 이 항목은 회로의 크기를 센다. (3)은 선형인 생성기를 연립일차방정식을 풀어 깨는 출처의 설명과 겹치며, 이 항목은 판별자의 크기를 적는다. (4)에서 정한 단어를 더하는 경우는 #cointossingphonerm 에 말로 적혀 있다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
수는 $0$ 이상인 정수이고, 회로와 크기는 [[boolean-circuit|불 회로]], 판별자와 $x \oplus y$는 [[adversary-with-queries|공격자와 응답자]], 무작위 단어와 $\approx_{s,\varepsilon}$은 [[computational-indistinguishability|계산으로 구별되지 않음]]의 것이다. $n$이 수일 때 $U_n$은 $\{0, 1\}^n$에서 [[uniform-distribution|균등 분포]]를 따르는 무작위 단어이다. $U_0$은 늘 빈 단어이다.

**의사난수 생성기.** $k < m$인 수 $k$, $m$과 수 $s$, 실수 $\varepsilon \ge 0$에 대하여, 함수 $G : \{0, 1\}^k \to \{0, 1\}^m$이 **$(s, \varepsilon)$-의사난수 생성기**(pseudorandom generator)라는 것은 정확히
$$
G(U_k) \approx_{s,\varepsilon} U_m
$$
일 때이다. $G$의 입력을 **씨앗**(seed)이라 한다.

**점근적인 꼴.** $G : \{0, 1\}^* \to \{0, 1\}^*$가 [[polynomial-time-function|다항 시간 함수]]이고 $|G(x)|$가 $|x|$로만 정해지며 $x \ne \varepsilon$이면 $|G(x)| > |x|$라 하자. $G$가 **점근적인 의사난수 생성기**라는 것은 정확히, 모든 $c \in \mathbb{N}$에 대하여 $N$이 있어 $n \ge N$이면 $G$를 $\{0, 1\}^n$으로 제한한 함수가 $(n^c, n^{-c})$-의사난수 생성기일 때이다. 이것은 $G(U_n)$과 길이가 같은 균등한 단어를 구별하는 이점에 대한 [[negligible-function|점근적 안전성]]이다.

이런 함수가 있다는 것을 정의가 말해 주지는 않는다. $G : \{0, 1\}^k \to \{0, 1\}^m$이 $(s, \varepsilon)$-의사난수 생성기라 하면 다음이 성립한다.

1. (씨앗을 모두 해 보기) $s \ge 10 \cdot 2^k - 4$이면 $\varepsilon \ge \frac{1}{2}$이다.
2. (씨앗 하나를 찍어 보기) $s \ge 2k + 2$이면 $\varepsilon \ge 2^{-k-1}$이다.
3. (선형인 함수) $h \in \{0, 1\}^m$이 있어 모든 $x, x' \in \{0, 1\}^k$에서 $G(x \oplus x') = G(x) \oplus G(x') \oplus h$이고 $s \ge 4k$이면 $\varepsilon \ge \frac{1}{2}$이다.
4. (출력을 고치기) $m' > k$이고 $f : \{0, 1\}^m \to \{0, 1\}^{m'}$이 크기가 $r \le s$인 회로로 계산되며 $f(U_m)$이 $\{0, 1\}^{m'}$에서 균등하면, $f(G(x))$를 값으로 하는 함수는 $(s - r, \varepsilon)$-의사난수 생성기이다. 특히 출력에서 정한 $m'$개의 자리만 남긴 함수는 $(s, \varepsilon)$-의사난수 생성기이고, $w \in \{0, 1\}^m$이면 값이 $w \oplus G(x)$인 함수는 $m \le s$일 때 $(s - m, \varepsilon)$-의사난수 생성기이다.
:::

:::english
Numbers are nonnegative integers; circuits and size, distinguishers and $x \oplus y$, random words and $\approx_{s,\varepsilon}$ are as in the corresponding entries. For a number $n$, $U_n$ is a random word uniformly distributed on $\{0, 1\}^n$. $U_0$ is always the empty word.

**Pseudorandom generators.** For numbers $k < m$, a number $s$ and a real $\varepsilon \ge 0$, a function $G : \{0, 1\}^k \to \{0, 1\}^m$ is an **$(s, \varepsilon)$-pseudorandom generator** if and only if
$$
G(U_k) \approx_{s,\varepsilon} U_m.
$$
The input of $G$ is called the **seed**.

**Asymptotic form.** Let $G : \{0, 1\}^* \to \{0, 1\}^*$ be a polynomial-time function such that $|G(x)|$ is determined by $|x|$ alone and $|G(x)| > |x|$ for $x \ne \varepsilon$. Then $G$ is an **asymptotic pseudorandom generator** if and only if for every $c \in \mathbb{N}$ there is $N$ such that for $n \ge N$ the restriction of $G$ to $\{0, 1\}^n$ is an $(n^c, n^{-c})$-pseudorandom generator. This is asymptotic security for the advantage in distinguishing $G(U_n)$ from a uniform word of the same length.

The definition does not say that such functions exist. If $G : \{0, 1\}^k \to \{0, 1\}^m$ is an $(s, \varepsilon)$-pseudorandom generator, the following hold.

1. (Trying all seeds) If $s \ge 10 \cdot 2^k - 4$, then $\varepsilon \ge \frac{1}{2}$.
2. (Guessing one seed) If $s \ge 2k + 2$, then $\varepsilon \ge 2^{-k-1}$.
3. (Linear functions) If there is $h \in \{0, 1\}^m$ with $G(x \oplus x') = G(x) \oplus G(x') \oplus h$ for all $x, x' \in \{0, 1\}^k$, and $s \ge 4k$, then $\varepsilon \ge \frac{1}{2}$.
4. (Modifying the output) If $m' > k$, $f : \{0, 1\}^m \to \{0, 1\}^{m'}$ is computed by a circuit of size $r \le s$, and $f(U_m)$ is uniform on $\{0, 1\}^{m'}$, then the function with value $f(G(x))$ is an $(s - r, \varepsilon)$-pseudorandom generator. In particular, keeping only $m'$ fixed positions of the output gives an $(s, \varepsilon)$-pseudorandom generator, and for $w \in \{0, 1\}^m$ the function with value $w \oplus G(x)$ is an $(s - m, \varepsilon)$-pseudorandom generator if $m \le s$.
:::

## 직관

반죽 한 덩이로 국수를 길게 뽑는 일과 비슷합니다. 반죽의 양은 그대로인데 국수는 훨씬 깁니다. 씨앗이 반죽이고 출력이 국수입니다. 씨앗은 $2^k$가지뿐이므로 출력도 많아야 $2^k$가지이고, 길이 $m$인 단어 $2^m$가지 가운데 아주 작은 일부만 나옵니다. 그래서 출력은 고르게 뽑은 단어와 통계적으로는 반드시 멉니다. 의사난수 생성기는 이 사실을 없애는 것이 아니라 정해진 크기의 회로가 알아채지 못하게 하는 것입니다.

(1)과 (2)는 아무리 잘 만든 생성기도 피할 수 없는 한계입니다. 씨앗을 다 해 볼 만큼 크면 "나올 수 있는 단어인가"를 표로 만들어 확인합니다. 그럴 여유가 없으면 씨앗 하나를 골라 그 출력과 같은지만 봅니다. 이점은 $2^{-k-1}$로 아주 작지만 $0$은 아닙니다. 그래서 정의에 $s$와 $\varepsilon$이 모두 있어야 하고, 씨앗의 길이 $k$는 $2^k$가 $s$보다 훨씬 크도록 정해야 합니다.

(3)은 덧셈만으로 만든 생성기가 통하지 않는다는 것입니다. 출력의 글자들이 씨앗의 글자를 $\oplus$로 더한 것이면, 글자 $k + 1$개 사이에는 반드시 관계식이 있습니다. 고르게 뽑은 단어는 그 관계식을 절반의 확률로만 지킵니다.

지금까지 어떤 함수가 점근적인 의사난수 생성기라는 것은 증명되지 않았습니다. 그래서 이 강의의 정리는 "이런 생성기가 있으면 저런 암호가 있다"는 꼴입니다.

## 성질의 증명

:::proof
[[adversary-with-queries|공격자와 응답자]]의 번호를 "AQ"를 붙여 인용한다. $U_m$의 처음 $k + 1$글자는 $\{0, 1\}^{k+1}$에서 균등하다. 단어 $y$의 처음 $k + 1$글자를 $y'$으로 쓴다.

**(1)** $S = \{G(x)' : x \in \{0, 1\}^k\}$는 원소가 $2^k$개 이하이다. $y' \in S$이면 $1$, 아니면 $0$을 내는 판별자 $D$는 AQ (5)의 (i)을 입력 $k + 1$개에 써서 크기가 $5 \cdot 2^{k+1} - 4 = 10 \cdot 2^k - 4$인 회로로 계산된다. $D(G(U_k))$는 늘 $1$이고 $P(D(U_m) = 1) = |S|/2^{k+1} \le \frac{1}{2}$이므로 이점이 $\frac{1}{2}$ 이상이다.

**(2)** $g = G(0^k)'$이라 하자. $y' = g$이면 $1$, 아니면 $0$을 내는 판별자는 AQ (4)의 표에 의해 크기가 $2(k + 1)$ 이하이다. 씨앗이 $0^k$일 확률이 $2^{-k}$이므로 $G(U_k)$에서 $1$일 확률은 $2^{-k}$ 이상이고, $U_m$에서는 $2^{-k-1}$이다. 이점은 $2^{-k} - 2^{-k-1} = 2^{-k-1}$ 이상이다.

**(3)** $u \in \{0, 1\}^{k+1}$과 $y \in \{0, 1\}^m$에 대하여, $u(i) = 1$인 자리 $i$에서 $y(i)$를 모두 $\oplus$로 더한 글자를 $u \cdot y$로 쓴다. $u \cdot (y \oplus z) = (u \cdot y) \oplus (u \cdot z)$이고 $(u \oplus u') \cdot y = (u \cdot y) \oplus (u' \cdot y)$이다. $L(x) = G(x) \oplus h$로 두면 가정에 의해 $L(x \oplus x') = L(x) \oplus L(x')$이다. $L(0^k) = L(0^k) \oplus L(0^k)$이므로 $L(0^k)$은 글자가 모두 $0$이다.

$e_1, \dots, e_k$를 글자 하나만 $1$인 길이 $k$인 단어라 하자. 모든 $x$는 $e_j$ 몇 개의 $\oplus$이므로, $x$를 $u \cdot L(x)$로 보내는 함수는 $k$개의 글자 $u \cdot L(e_1), \dots, u \cdot L(e_k)$로 정해진다. $u$는 $2^{k+1}$개이고 이런 글자의 열은 [[number-of-functions|함수의 개수]]의 (3)에 의해 $2^k$개이므로, [[pigeonhole-principle|비둘기집 원리]]에 의해 같은 함수를 주는 $u \ne u'$이 있다. $v = u \oplus u'$은 글자가 모두 $0$은 아니고, 모든 $x$에서 $v \cdot L(x) = 0$이다. 곧 $v \cdot G(x) = v \cdot h$로 $x$와 관계가 없다.

$v \cdot y$를 내는 판별자 $D$는 많아야 $k + 1$글자를 $\oplus$로 더하므로 AQ (4)의 $4n$을 $n = 1$에서 $k$번 이하 써서 크기가 $4k$ 이하이다. $P(D(G(U_k)) = 1)$은 $0$이거나 $1$이다. $v(i) = 1$인 자리 $i$를 하나 잡으면, $y$의 $i$번째 글자를 바꿀 때마다 $v \cdot y$가 바뀌므로 $P(D(U_m) = 1) = \frac{1}{2}$이다. 이점은 $\frac{1}{2}$이다.

**(4)** $G(U_k) \approx_{(s - r) + r, \varepsilon} U_m$이므로 [[computational-indistinguishability|계산으로 구별되지 않음]]의 (2)의 (i)에 의해 $f(G(U_k)) \approx_{s-r,\varepsilon} f(U_m)$이고, $f(U_m)$은 $U_{m'}$과 분포가 같다. 정한 자리의 글자만 내는 회로는 크기가 $0$이고, $w \oplus y$를 내는 회로는 AQ (4)에 의해 크기가 $m$ 이하이며, 두 경우 모두 $f(U_m)$이 균등하다.
:::

## 예시와 반례

:::example[아주 작은 회로만 속이는 생성기]
$k \ge 1$이고 $G(x)$가 $x$ 뒤에 $x$의 첫 글자를 한 번 더 적은 단어라 합시다. $G : \{0, 1\}^k \to \{0, 1\}^{k+1}$입니다. 출력의 글자는 하나씩 보면 모두 균등합니다. 크기가 $0$인 판별자는 글자 하나를 그대로 내거나 정해진 글자를 낼 뿐이므로 $G$는 $(0, 0)$-의사난수 생성기입니다. 그러나 첫 글자와 마지막 글자의 $\oplus$를 내는 크기 $4$인 판별자는 $G(U_k)$에서 늘 $0$, $U_{k+1}$에서 확률 $\frac{1}{2}$로 $1$을 냅니다. $\varepsilon < \frac{1}{2}$이면 $G$는 $(4, \varepsilon)$-의사난수 생성기가 아닙니다.
:::

:::example[한계에 수를 넣어 보기]
씨앗의 길이가 $128$이면 (1)은 크기가 약 $2^{131.3}$인 회로를 말하고, (2)는 크기 $258$로 얻는 이점 $2^{-129}$를 말합니다. 그래서 $k = 128$일 때 "크기 $2^{60}$, 이점 $2^{-40}$"을 바라는 것은 이 두 한계와 부딪히지 않지만, $\varepsilon = 2^{-130}$을 바라는 것은 $s \ge 258$이면 어떤 $G$로도 이룰 수 없습니다.
:::

:::counterexample[같은 출력을 두 번 이어 적은 함수]
$G$가 의사난수 생성기라고 해서 한 씨앗을 두 번 써도 되는 것은 아닙니다. $H(x) = G(x)G(x)$는 길이가 $2m$인 단어를 내지만, $1$번째와 $m + 1$번째 글자의 $\oplus$를 보는 크기 $4$인 판별자의 이점이 $\frac{1}{2}$입니다. $G$가 어떤 함수이든 그렇습니다. (4)는 $H$에 쓸 수 없습니다. $f(y) = yy$는 크기가 $0$이지만 $f(U_m)$이 균등하지 않습니다.
:::

## 확인 질문

:::check[$k = 0$이면 정의와 (1)–(3)은 무엇을 말하는가?]
씨앗이 빈 단어 하나이므로 $G$의 출력은 정해진 단어 $g \in \{0, 1\}^m$입니다. (3)의 조건은 $h = g$로 성립하고, 크기 $0$인 판별자가 첫 글자만 보아도 이점이 $\frac{1}{2}$입니다. (1)의 $s \ge 6$, (2)의 $s \ge 2$는 이보다 약한 주장입니다. 씨앗 없이는 난수를 만들 수 없습니다.
:::

:::check[$(s, \varepsilon)$-의사난수 생성기의 출력에서 첫 글자가 $1$일 확률은 얼마나 $\frac{1}{2}$에서 벗어날 수 있는가?]
첫 글자를 그대로 내는 판별자의 크기가 $0$이므로 $s$가 무엇이든 벗어난 정도는 $\varepsilon$ 이하입니다. 출력의 어느 자리에서도 같습니다.
:::
