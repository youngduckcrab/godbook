---
title: 세 제곱수의 합 정리
title_en: The Three-Square Theorem
aliases: [가우스–르장드르 정리, 르장드르의 세 제곱수 정리, 세 제곱수의 합, Gauss–Legendre three-square theorem, Legendre's three-square theorem, sums of three squares]
kind: theorem
field: number-theory
msc: ["11E25", "11E12", "11D09"]
level: undergrad
summary: 0 이상인 정수가 세 정수의 제곱의 합인 것은 정확히 4 의 거듭제곱과 8m + 7 의 곱으로 쓸 수 없을 때이다. 유리수의 제곱까지 허락해도 답은 같다. 8 로 나눈 나머지가 3 인 자연수는 세 홀수의 제곱의 합이다.
proof: full
requires: [even-and-odd, congruence-modulo-n, congruence-arithmetic, prime-number, prime-power-divisors, rational-numbers-field, square-root-exists, p-adic-numbers, diagonalization-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, base-change-of-quadratic-forms, locally-isotropic-everywhere, hasse-minkowski-theorem, davenport-cassels-lemma, sums-of-three-squares-in-2-adic-numbers, product-of-sums-of-two-squares]
sources:
  - ref: clark-euclidean-adc-forms
    loc: "Introduction, Corollary 2 와 그 앞뒤의 문단, p.2"
    checked: original
    note: "Corollary 2 의 진술은 (1)의 (가)와 (다)가 같다는 것이다. 유리수에서 나타내는 조건을 하세–민코프스키 정리로 실수와 모든 p 진수체에 옮기고, 실수, 홀수인 소수, 2 를 차례로 살핀 다음 오브리와 다벤포트–캐슬스의 정리로 정수에 옮기는 길을 문단 하나로 설명한다. 이 항목의 증명도 같은 길이고, 각 곳의 조건은 앞 항목의 번호로 확인한다. 출처는 이 증명이 본질적으로 L. Aubry 의 것이라고 적는다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.3절 Representations, Corollary 6.16 의 b) (Theorem of Gauß-Legendre), p.79, 증명 p.80"
    checked: original
    note: "출처는 격자의 동치류가 하나뿐인 종(genus)에 관한 정리의 따름정리로 얻는다. 4 로 나누어떨어지지 않으면 공약수가 없는 세 정수로 쓸 수 있다는 것도 함께 진술한다. 음수를 빼는 조건은 적혀 있지 않고, 이 항목은 0 이상인 정수로 한정해 진술한다."
  - ref: moreno-three-squares
    loc: "1. Introduction, p.1"
    checked: original
    note: "역사와 맥락에 적은 연도와 이름의 근거이다. 8m + 3 꼴의 수가 모두 세 홀수의 제곱의 합이라는 진술도 여기에 있고, (3)이 그 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 $0$ 이상인 정수이다. 정수 $n$이 **세 제곱수의 합**(sum of three squares)인 것은 정확히 $n = x^2 + y^2 + z^2$인 정수 $x$, $y$, $z$가 있을 때이다. $0 = 0^2$도 제곱수로 친다. $4^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 거듭제곱이고 $4^0 = 1$이다. 다음이 성립한다.

1. (**세 제곱수의 합 정리**, 가우스–르장드르) 다음 세 조건은 서로 같다.
   - (가) $n$은 세 제곱수의 합이다.
   - (나) $n = x^2 + y^2 + z^2$인 [[rational-numbers-field|유리수]] $x$, $y$, $z$가 있다.
   - (다) $n = 4^k(8m + 7)$인 $0$ 이상의 정수 $k$, $m$이 없다.
2. (나머지로 판정하기)
   - (i) $4 \nmid n$이면, $n$이 세 제곱수의 합인 것은 정확히 $n \not\equiv 7 \pmod 8$일 때이다.
   - (ii) $4n$이 세 제곱수의 합인 것은 정확히 $n$이 세 제곱수의 합일 때이다.
3. (세 홀수) $n \equiv 3 \pmod 8$이면 $n = x^2 + y^2 + z^2$인 양의 홀수 $x$, $y$, $z$가 있다. 이때 $n = x^2 + y^2 + z^2$인 정수 $x$, $y$, $z$는 언제나 모두 홀수이다.
:::

:::english
Let $n$ be a nonnegative integer. The integer $n$ is a **sum of three squares** if and only if there are integers $x$, $y$, $z$ with $n = x^2 + y^2 + z^2$. Here $0 = 0^2$ counts as a square. The power $4^k$ is that of the entry on prime powers and their divisors, with $4^0 = 1$. The following hold.

1. (**The three-square theorem**, Gauss–Legendre) The following three conditions are equivalent.
   - (a) $n$ is a sum of three squares.
   - (b) There are rational numbers $x$, $y$, $z$ with $n = x^2 + y^2 + z^2$.
   - (c) There are no nonnegative integers $k$, $m$ with $n = 4^k(8m + 7)$.
2. (Deciding by remainders)
   - (i) If $4 \nmid n$, then $n$ is a sum of three squares if and only if $n \not\equiv 7 \pmod 8$.
   - (ii) $4n$ is a sum of three squares if and only if $n$ is a sum of three squares.
3. (Three odd numbers) If $n \equiv 3 \pmod 8$, then there are positive odd integers $x$, $y$, $z$ with $n = x^2 + y^2 + z^2$. In this case any integers $x$, $y$, $z$ with $n = x^2 + y^2 + z^2$ are all odd.
:::

## 직관

$7$이 세 제곱수의 합이 아니라는 것은 $8$로 나눈 나머지만 보아도 압니다. 정리가 말하는 것은 그 거꾸로입니다. $2$의 거듭제곱으로 나눈 나머지에서 막히지 않는 수는 실제로 세 제곱수의 합입니다.

증명은 세 정수를 직접 찾지 않습니다. 정수를 유리수로 넓히고, 유리수를 다시 실수와 모든 $p$진수로 넓혀서 문제를 쉽게 만듭니다. 실수에서는 $n \ge 0$이면 되고, 홀수인 소수 $p$의 $\mathbb{Q}_p$에서는 언제나 됩니다. 그래서 조건이 남는 곳은 $\mathbb{Q}_2$ 하나이고, 거기서 막히는 수가 $4^k(8m + 7)$ 꼴입니다. 돌아오는 길은 두 걸음입니다. 하세–민코프스키 정리가 유리수로, 다벤포트–캐슬스 보조정리가 정수로 데려다줍니다.

짧아 보이지만 무거운 정리를 씁니다. $x^2 + y^2 + z^2 = nw^2$은 네 변수의 방정식이고, 네 변수의 [[hasse-minkowski-for-four-variables|하세–민코프스키 정리]]를 증명할 때 등차수열 속에 소수가 있다는 디리클레 정리를 썼습니다.

## 증명

:::idea
(다)에서 (가)로 가는 것이 핵심이다. $\mathsf{q}[1, 1, 1]$이 $n$을 모든 곳에서 나타낸다는 것을 확인하고, 하세–민코프스키 정리와 다벤포트–캐슬스 보조정리를 차례로 쓴다.
:::

:::hint
$n = x^2 + y^2 + z^2$인 유리수가 있는지를 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 확인하는 문제로 바꾸어 보세요.
:::

:::hint
$p$가 홀수이면 $\mathsf{q}[1, 1, 1, -n]$의 처음 세 계수는 $p$로 나누어떨어지지 않습니다.
:::

:::proof
**(1)의 증명.** 정수는 유리수이므로 (가)이면 (나)이다. (나)이면 (다)인 것은 [[sums-of-three-squares-in-2-adic-numbers|ℚ₂ 에서의 세 제곱의 합]]의 (4)이다.

(다)를 가정하자. $n = 0$이면 $0 = 0^2 + 0^2 + 0^2$이다. $n \ge 1$이라 하고, $\mathbb{Q}^3$ 위의 [[diagonalization-of-quadratic-forms|대각형]] $\mathsf{q}[1, 1, 1]$이 모든 곳에서 $n$을 나타냄을 보인다. "모든 곳"과 "나타낸다"는 [[locally-isotropic-everywhere|모든 곳에서 국소 등방인 이차형식]]의 것이다.

- $\mathbb{R}$에서는 $n = (\sqrt{n})^2 + 0^2 + 0^2$이다([[square-root-exists|제곱근의 존재]]).
- $p$가 홀수인 [[prime-number|소수]]라 하자. $p \nmid 1$이므로 모든 곳에서 국소 등방인 이차형식의 (7)의 (i)에 의해 $\mathsf{q}[1, 1, 1, -n]$은 $\mathbb{Q}_p$에서 등방이다. [[base-change-of-quadratic-forms|이차형식을 다른 체로 옮기기]]의 (5)의 (ii)에 의해 이것은 $\mathbb{Q}_p$ 위의 대각형 $\mathsf{q}[1, 1, 1, -n]$이 [[isotropic-quadratic-form|등방]]이라는 말이고, [[represented-values-and-isotropy|나타내는 값의 판정]]의 (2)에 의해 $\mathsf{q}[1, 1, 1]$은 $\mathbb{Q}_p$에서 $n$을 나타낸다.
- $\mathbb{Q}_2$에서는 (다)와 ℚ₂ 에서의 세 제곱의 합의 (3)의 (ii)에 의해 $n = x^2 + y^2 + z^2$인 $x, y, z \in \mathbb{Q}_2$가 있다.

[[hasse-minkowski-theorem|하세–민코프스키 정리]]의 (2)에 의해 $\mathsf{q}[1, 1, 1]$은 $\mathbb{Q}$에서 $n$을 나타낸다. 곧 $n$은 유리수 세 개의 제곱의 합이다. [[davenport-cassels-lemma|다벤포트–캐슬스 보조정리]]의 (4)에 의해 $n$은 정수 세 개의 제곱의 합이다. 이것이 (가)이다.

**(2)의 증명.** (i) $n = 4^k(8m + 7)$이고 $4 \nmid n$이면 $k = 0$이므로 $n = 8m + 7 \equiv 7 \pmod 8$이다. 거꾸로 $n \ge 0$이고 $n \equiv 7 \pmod 8$이면 $n = 8m + 7$인 정수 $m \ge 0$이 있고, $n = 4^0(8m + 7)$이다. 따라서 $4 \nmid n$일 때 (1)의 (다)는 $n \not\equiv 7 \pmod 8$과 같다.

(ii) $n = 4^k(8m + 7)$이면 $4n = 4^{k+1}(8m + 7)$이다. 거꾸로 $4n = 4^k(8m + 7)$이라 하자. $8m + 7$은 [[even-and-odd|홀수]]이고 $4n$은 짝수이므로 $k \ge 1$이고, $n = 4^{k-1}(8m + 7)$이다. 따라서 (1)의 (다)는 $n$과 $4n$에 대하여 같은 조건이다.

**(3)의 증명.** $n \equiv 3 \pmod 8$이면 $n$은 홀수이므로 $4 \nmid n$이고 $n \not\equiv 7 \pmod 8$이다. (2)의 (i)에 의해 $n = x^2 + y^2 + z^2$인 정수 $x$, $y$, $z$가 있다. 이런 정수 $x$, $y$, $z$를 아무것이나 잡자. $a$가 짝수이면 $a = 2b$에서 $a^2 = 4b^2 \equiv 0 \pmod 4$이고, $a$가 홀수이면 $a = 2b + 1$에서 $a^2 = 4(b^2 + b) + 1 \equiv 1 \pmod 4$이다. $x$, $y$, $z$ 가운데 홀수의 개수를 $j$라 하면 [[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 (1)에 의해 $n \equiv j \pmod 4$이다. $n \equiv 3 \pmod 4$이고 $0 \le j \le 3$이므로 $j = 3$이다. 곧 셋은 모두 홀수이다. 홀수는 $0$이 아니고 부호를 바꾸어도 홀수이며 제곱이 같으므로, 셋을 양의 홀수로 잡을 수 있다.
:::

## 예시와 반례

:::example[2023, 2024, 1000]
$2023 = 8 \cdot 252 + 7$이므로 세 제곱수의 합이 아닙니다. $2024 = 4 \cdot 506$이고 $506 = 8 \cdot 63 + 2$입니다. (2)의 (ii)에 의해 $506$을 보면 되고, $4 \nmid 506$이고 나머지가 $2$이므로 세 제곱수의 합입니다. 실제로 $2024 = 42^2 + 14^2 + 8^2$입니다. $1000 = 4 \cdot 250$이고 $250 = 15^2 + 5^2 + 0^2$이므로 $1000 = 30^2 + 10^2 + 0^2$입니다.
:::

:::example[세 홀수로 쓰는 방법이 여럿인 27]
$27 = 8 \cdot 3 + 3$입니다. $27 = 5^2 + 1^2 + 1^2$이고 $27 = 3^2 + 3^2 + 3^2$입니다. (3)이 말하는 대로 어느 쪽도 짝수를 쓰지 않습니다. 정리는 세 제곱수가 있다는 것만 말하고 하나뿐이라고는 하지 않습니다.
:::

:::counterexample[3 과 5 의 곱]
$3 = 1^2 + 1^2 + 1^2$이고 $5 = 2^2 + 1^2 + 0^2$이지만 곱 $15 = 8 \cdot 1 + 7$은 세 제곱수의 합이 아닙니다. [[product-of-sums-of-two-squares|두 제곱수의 합의 곱]]이 다시 두 제곱수의 합인 것과 다릅니다. 그래서 소수마다 표현을 찾아 곱하는 방법으로는 이 정리를 얻을 수 없습니다.
:::

:::counterexample[4 로 나누어떨어지는 수를 나머지만으로 판정하기]
(2)의 (i)에서 $4 \nmid n$을 빼면 거짓입니다. $28$을 $8$로 나눈 나머지는 $4$이지만 $28 = 4 \cdot 7$이므로 세 제곱수의 합이 아닙니다.
:::

## 역사와 맥락

Moreno 의 논문(p.1)에 따르면, 세 개 이하의 제곱수의 합이 아닌 양의 정수가 $4^s(8m + 7)$ 꼴의 수라는 것을 르장드르가 1798년에 증명했고, 가우스는 1801년에 정수를 공약수가 $1$뿐인 세 정수의 제곱의 합으로 쓰는 방법의 개수에 관한 공식까지 얻었습니다.

## 확인 질문

:::check[$n$이 자연수이고 $4n = x^2 + y^2 + z^2$이면 정수 $x$, $y$, $z$는 모두 짝수입니까?]
그렇습니다. (3)의 증명처럼 셋 가운데 홀수의 개수를 $j$라 하면 $4n \equiv j \pmod 4$이므로 $j \equiv 0 \pmod 4$이고, $0 \le j \le 3$이므로 $j = 0$입니다. 그래서 $n = \left(\frac{x}{2}\right)^2 + \left(\frac{y}{2}\right)^2 + \left(\frac{z}{2}\right)^2$도 정수의 제곱의 합입니다. 이것은 정리를 쓰지 않고 (2)의 (ii)의 한 방향을 증명하는 방법이기도 합니다.
:::

:::check[이웃한 두 자연수 $n$, $n + 1$이 둘 다 세 제곱수의 합이 아닐 수 있습니까?]
있을 수 있습니다. $n = 111$이면 $111 = 8 \cdot 13 + 7$이고 $112 = 4^2 \cdot 7$이므로 둘 다 $4^k(8m + 7)$ 꼴입니다.
:::
