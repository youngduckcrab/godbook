---
title: 2의 르장드르 기호
title_en: Legendre Symbol of 2
aliases: [제2 보충 법칙, second supplementary law, 2가 이차잉여일 조건, (2/p), −2의 르장드르 기호]
kind: theorem
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 소수 p 에서 2 가 법 p 의 이차잉여인 것이 정확히 p 를 8 로 나눈 나머지가 1 이나 7 일 때라는 것을, 이차잉여에 관한 가우스 보조정리의 개수를 p 를 8 로 나눈 나머지에 따라 직접 세어 보이고, −2 의 르장드르 기호도 함께 구한다. 그 준비로 정수 구간의 원소 개수를 진술한다.
requires: [gauss-lemma-for-quadratic-residues, legendre-symbol, legendre-symbol-of-minus-one, quadratic-residue, prime-number, divisibility, even-and-odd, well-ordering-principle, integer-cancellation, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, division-theorem, residues-modulo-n, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.1절 Statement of the Quadratic Reciprocity Law, Theorem 4.1.7 의 둘째 문단 (p.72). 4.3.1절 Euler's Proposition, Proposition 4.3.5 (Legendre Symbol of 2) 와 그 증명 (p.80), Lemma 4.3.3 (pp.77–78), SAGE Example 4.3.2 (pp.76–77)
    checked: original
    note: "출처는 Theorem 4.1.7(p.72)에서 상호법칙과 함께 (2/p) 가 p ≡ ±1 (mod 8) 이면 1, p ≡ ±3 (mod 8) 이면 −1 이라고 진술하고, Proposition 4.3.5(p.80)에서 같은 진술을 따로 증명한다. 출처는 Proposition 4.3.4(Euler, (a/p) 가 p 를 4a 로 나눈 나머지에만 따른다)의 증명 바로 뒤에 'The following more careful analysis in the special case when a = 2 helps illustrate the proof of the above lemma' 라고 적고 이 명제를 둔다(p.80). 출처의 증명은 가우스 보조정리(Lemma 4.3.1)를 a = 2 에 쓰고, S = {2, 4, …, p − 1} 가운데 구간 (p/2, p) 에 드는 원소의 개수를 #((p/4, p/2) ∩ Z) 로 옮긴 뒤 p = 8c + r 로 써서, 구간의 끝을 짝수만큼 옮겨도 정수 개수의 홀짝이 같다는 Lemma 4.3.3(pp.77–78)으로 #((r/4, r/2) ∩ Z) 의 홀짝으로 줄인다(그 마지막 관계는 법 2 의 합동인데 'the last equality' 라고 부른다. 그 쪽을 그림으로 확인했다). 출처 SAGE Example 4.3.2(p.77)의 gauss(2, 13), gauss(2, 31) 도 a = 2 에서 줄인 수를 늘어놓아 음수를 세며, (2)와 같은 발상이다. 출처의 집합 (p/4, p/2) ∩ Z 는 이 항목의 (2)의 N 과 같은 집합이다(k < p/2 는 k ≤ m 과, k > p/4 는 2k > m 과 같다). 이 항목은 유리수 구간과 Lemma 4.3.3 을 쓰지 않고, (1)의 정수 구간의 원소 개수로 N 의 원소 개수를 네 경우마다 정확히 세었다(출처는 이 개수를 법 2 로만 구한다). (4)의 (−2/p) 는 출처가 명제로 따로 두지 않으며, Example 4.1.8(p.73)이 (69/389) 를 계산하는 도중에 (−2/23) = (−1/23)(2/23) 으로 같은 방법을 쓴다. 출처 연습문제 4.6(p.90)은 x² + y² ≡ 1 (mod p) 의 해를 세어 (2/p) = 1 이 p ≡ ±1 (mod 8) 과 같다는 것을 다른 길로 증명하게 하고, 연습문제 4.9(b)의 iii(p.91)은 같은 꼴을 야코비 기호 (2/n) 에 대하여 묻는다. (4)의 조건 p ≡ 1, 3 (mod 8) 은 출처 연습문제 5.10(p.122)이 p = x² + 2y² 꼴로 쓰이는 홀수인 소수의 조건으로 드는 합동과 같다. 반례 '법 9에서 2'와 관련하여, 출처 연습문제 4.9(a)(p.91)는 야코비 기호가 1 이어도 a 가 법 n 의 제곱이 아닐 수 있는 예를 묻는다(답 p.153 은 a = 19, n = 20 을 든다). 이 반례는 야코비 기호를 쓰지 않지만, 합성수 법에서 소수 법의 판정이 맞지 않는 예라는 점에서 같은 발상이다. 확인 질문 '$p = 3$, $5$, $7$에서 (2)의 $N$을 직접 구하고 $c = 0$인 경우의 값과 맞춰 보라.'의 (2/5) = −1 은 출처 Definition 4.1.2 뒤의 예(p.70)에, (2/3) = −1 은 SAGE Example 4.1.3(p.71)과 Example 4.1.8(p.73)에 같은 값으로 나온다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인((−2/p) 의 출처 주장 대조, p = 3 경계, 400 미만 소수의 전수 확인 기록). 독립 검토 없음"
added: 2026-12-01
---

:::statement
원소의 개수 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이고, $0$ 이상인 정수 $k$의 거듭제곱 $(-1)^k$는 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 진술의 것이다. 르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이고, 분수가 아니라 $-1$, $0$, $1$ 가운데 하나인 정수이다.

1. (정수 구간의 원소 개수) 정수 $s$, $t$가 $s \le t + 1$을 만족하면 집합 $\{k \in \mathbb{Z} : s \le k \le t\}$는 원소를 $t - s + 1$개 갖는다. 특히 $s = t + 1$이면 이 집합은 공집합이다.

아래에서 $p$는 홀수인 [[prime-number|소수]]이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다.

2. ($a = 2$의 셈) $p \nmid 2$이고, [[gauss-lemma-for-quadratic-residues|이차잉여에 관한 가우스 보조정리]]를 $a = 2$에 쓸 때 모든 $k \in \{1, \dots, m\}$에 대하여 $r_k = 2k$이며, 그 보조정리의 (4)의 집합은 $N = \{k \in \{1, \dots, m\} : 2k > m\}$이다. $p \equiv 1$, $p \equiv 3$, $p \equiv 5$, $p \equiv 7 \pmod 8$ 가운데 정확히 하나가 성립하고, $p$를 $8$로 나눈 몫을 $c$라 하면 $c \ge 0$이며 $\nu = |N|$은 차례로 $2c$, $2c + 1$, $2c + 1$, $2c + 2$이다.
3. ($2$의 기호) $\left(\frac{2}{p}\right) = 1$인 것은 정확히 $p \equiv 1 \pmod 8$이거나 $p \equiv 7 \pmod 8$일 때이고, $\left(\frac{2}{p}\right) = -1$인 것은 정확히 $p \equiv 3 \pmod 8$이거나 $p \equiv 5 \pmod 8$일 때이다. 따라서 $2$가 법 $p$의 이차잉여인 것은 정확히 $p \equiv 1$이거나 $p \equiv 7 \pmod 8$일 때이다.
4. ($-2$의 기호) $\left(\frac{-2}{p}\right) = 1$인 것은 정확히 $p \equiv 1 \pmod 8$이거나 $p \equiv 3 \pmod 8$일 때이고, $\left(\frac{-2}{p}\right) = -1$인 것은 정확히 $p \equiv 5 \pmod 8$이거나 $p \equiv 7 \pmod 8$일 때이다.
:::

:::english
The number of elements $|A|$ is as in the entry on the number of elements, and for an integer $k \ge 0$ the power $(-1)^k$ is the one in the statement of the entry on the Legendre symbol of $-1$. The Legendre symbol $\left(\frac{a}{p}\right)$ is as in the entry on the Legendre symbol; it is not a fraction but an integer equal to one of $-1$, $0$, $1$.

1. (Number of elements of an integer interval) If integers $s$, $t$ satisfy $s \le t + 1$, then the set $\{k \in \mathbb{Z} : s \le k \le t\}$ has $t - s + 1$ elements. In particular, if $s = t + 1$ this set is empty.

Below, $p$ is an odd prime, and $m$ is the natural number with $p = 2m + 1$, determined by item (5) of the entry on quadratic residues.

2. (The count for $a = 2$) We have $p \nmid 2$, and when Gauss's lemma on quadratic residues is applied with $a = 2$, we have $r_k = 2k$ for every $k \in \{1, \dots, m\}$, and the set in item (4) of that lemma is $N = \{k \in \{1, \dots, m\} : 2k > m\}$. Exactly one of $p \equiv 1$, $p \equiv 3$, $p \equiv 5$, $p \equiv 7 \pmod 8$ holds, and if $c$ is the quotient of $p$ on division by $8$, then $c \ge 0$ and $\nu = |N|$ equals $2c$, $2c + 1$, $2c + 1$, $2c + 2$ respectively.
3. (The symbol of $2$) We have $\left(\frac{2}{p}\right) = 1$ exactly when $p \equiv 1 \pmod 8$ or $p \equiv 7 \pmod 8$, and $\left(\frac{2}{p}\right) = -1$ exactly when $p \equiv 3 \pmod 8$ or $p \equiv 5 \pmod 8$. Hence $2$ is a quadratic residue modulo $p$ exactly when $p \equiv 1$ or $p \equiv 7 \pmod 8$.
4. (The symbol of $-2$) We have $\left(\frac{-2}{p}\right) = 1$ exactly when $p \equiv 1 \pmod 8$ or $p \equiv 3 \pmod 8$, and $\left(\frac{-2}{p}\right) = -1$ exactly when $p \equiv 5 \pmod 8$ or $p \equiv 7 \pmod 8$.
:::

## 직관

[[gauss-lemma-for-quadratic-residues|이차잉여에 관한 가우스 보조정리]]를 $a = 2$에 쓰면 셈이 아주 쉬워집니다. $2, 4, \dots, 2m$은 모두 $p$보다 작으므로 나머지가 자기 자신이고, 세어야 할 것은 이 짝수 가운데 $m$보다 큰 것의 개수뿐입니다. $m$보다 큰 짝수 $2k$는 $k$가 $m$의 절반쯤부터 $m$까지일 때이므로, 그 개수는 대략 $m$의 절반, 곧 $p$의 $4$분의 $1$쯤입니다. 개수의 홀짝은 $m$을 $4$로 나눈 나머지, 곧 $p$를 $8$로 나눈 나머지로 정해집니다.

(1)은 이 셈의 도구입니다. 정수 $s$부터 $t$까지는 $t - s + 1$개라는, 계단의 칸 수를 세는 사실입니다. 맨 아래 칸 $s$에서 맨 위 칸 $t$까지 오르면 $t - s$번 올라가고, 칸은 그보다 하나 많습니다. $s = t + 1$이면 칸이 없습니다.

(4)는 [[legendre-symbol|르장드르 기호]]의 곱셈성으로 $-2 = (-1) \cdot 2$를 쪼갠 것입니다. $p$를 $8$로 나눈 나머지가 정해지면 $4$로 나눈 나머지도 정해지므로 $-1$의 기호와 $2$의 기호를 함께 알 수 있습니다.

## 증명

:::idea
가우스 보조정리를 $a = 2$에 쓰면 $\nu$는 $2k > m$인 $k \in \{1, \dots, m\}$의 개수이다. $p = 8c + 1, 8c + 3, 8c + 5, 8c + 7$마다 $m$을 $c$로 적고, 그 $k$가 이루는 정수 구간의 원소를 (1)로 센다.
:::

:::hint
$p = 8c + 3$이면 $m = 4c + 1$입니다. $2k > 4c + 1$인 정수 $k$는 어디서부터인가요?
:::

:::hint
$\nu$의 홀짝만 알면 [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (1)로 $(-1)^\nu$가 정해집니다.
:::

:::proof
아래에서 정수와 부등식에 관하여 [[prime-number|소수]]의 (Z1), (Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7), (L1)을 인용하고, 정수의 계산 법칙은 정렬 원리의 진술에서 받아들인 것을 쓴다. 짝수와 홀수는 [[even-and-odd|짝수와 홀수]]의 것이고, 그 항목에서 받아들인 사실에 의해 둘 다인 정수는 없다. 가우스 보조정리의 $r_k$, $N$, $\nu$는 그 항목의 진술의 것이다.

**(1)** $n = t - s + 1$이라 하면 $s \le t + 1$과 (Z7)에 의해 $n \ge 0$이다. $I = \{k \in \mathbb{Z} : s \le k \le t\}$라 하자. $i \in \{1, \dots, n\}$이면 (Z7)에 의해 $s \le i + s - 1 \le n + s - 1 = t$이므로 $i + s - 1 \in I$이다. 그래서 $i$를 $i + s - 1$로 보내는 [[function|함수]] $h : \{1, \dots, n\} \to I$가 있다. $h(i) = h(j)$이면 (Z7)로 양변에서 $s - 1$을 빼어 $i = j$이므로 $h$는 단사이다. $k \in I$이면 $i = k - s + 1$은 정수이고, (Z7)에 의해 $s \le k$에서 $1 \le i$, $k \le t$에서 $i \le n$이며 $h(i) = k$이므로 $h$는 전사이다. 따라서 $h$는 [[injective-surjective-bijective|전단사]]이고, [[finite-set|유한집합]]의 정의에 의해 $I$는 원소를 $n$개 갖는다. $s = t + 1$이면 $n = 0$이고 유한집합의 (F2)에 의해 원소를 $0$개 갖는 집합은 $\emptyset$뿐이므로 $I = \emptyset$이다.

**(2)** $p \mid 2$이면 소수의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $p \le 2$인데, 이차잉여의 (5)에 의해 $p \ge 3$이므로 (L1)에 어긋난다. 따라서 $p \nmid 2$이고 가우스 보조정리를 $a = 2$에 쓸 수 있다. $k \in \{1, \dots, m\}$이면 (Z3)에 의해 $1 \le 2 \le 2k \le 2m = p - 1$이고 $2k \equiv 2k \pmod p$이므로, [[residues-modulo-n|법 n에 대한 나머지]]의 (1)의 유일성에 의해 $2k$를 $p$로 나눈 나머지 $r_k$는 $2k$이다. 따라서 $N = \{k \in \{1, \dots, m\} : 2k > m\}$이다.

$p$를 $8$로 나눈 나머지를 $e$, 몫을 $c$라 하자. [[division-theorem|나눗셈 정리]]의 뜻으로 $p = 8c + e$이고 $0 \le e \le 7$이며, 나머지의 (1)에 의해 $p \equiv e \pmod 8$이다. $e$가 짝수이면 $e = 2f$인 정수 $f$가 있어 $p = 2(4c + f)$가 짝수인데 $p$는 홀수이므로 그럴 수 없다. $0 \le e \le 7$인 정수 가운데 짝수가 아닌 것은 $1, 3, 5, 7$뿐이므로($0 = 2 \cdot 0$, $2 = 2 \cdot 1$, $4 = 2 \cdot 2$, $6 = 2 \cdot 3$) $e \in \{1, 3, 5, 7\}$이고, $e$는 하나뿐이므로 나머지의 (2)에 의해 네 합동 가운데 정확히 하나가 성립한다. $c \le -1$이면 (Z3)과 (Z7)에 의해 $p = 8c + e \le -8 + 7 = -1$이 되어 $p \ge 3$과 (L1)에 어긋나므로, (Z5)와 (Z1)에 의해 $c \ge 0$이다.

$e$마다 $2m + 1 = 8c + e$이므로 $2m = 8c + (e - 1)$이고, [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $m$은 $e = 1, 3, 5, 7$에서 차례로 $4c$, $4c + 1$, $4c + 2$, $4c + 3$이다. 이제 $e = 1, 3$이면 $s = 2c + 1$로, $e = 5, 7$이면 $s = 2c + 2$로 두고, 정수 $k$에 대하여 "$2k > m$인 것은 정확히 $k \ge s$일 때"임을 보인다.
- $k \ge s$이면 (Z3)에 의해 $2k \ge 2s$이고, $2s$는 $e = 1, 3, 5, 7$에서 $4c + 2$, $4c + 2$, $4c + 4$, $4c + 4$로 $m$보다 크다((Z7)과 $0 < 1$). 따라서 $2k > m$이다.
- $k < s$이면 (Z1)에 의해 $k \le s - 1$이고 (Z3)에 의해 $2k \le 2s - 2$이며, $2s - 2$는 차례로 $4c$, $4c$, $4c + 2$, $4c + 2$로 $m$ 이하이다. 따라서 (L1)에 의해 $2k > m$이 아니다.

(Z5)에 의해 $k \ge s$와 $k < s$ 가운데 하나가 성립하므로 위 두 경우로 끝난다. $c \ge 0$이므로 $s \ge 1$이고, $s \le m + 1$이다(차례로 $2c + 1 \le 4c + 1$, $2c + 1 \le 4c + 2$, $2c + 2 \le 4c + 3$, $2c + 2 \le 4c + 4$). $k \in N$이면 $k \le m$이고 $2k > m$이므로 $s \le k \le m$이다. 거꾸로 $s \le k \le m$이면 (Z6)에 의해 $1 \le k$이고 $2k > m$이므로 $k \in N$이다. 따라서 $N = \{k \in \mathbb{Z} : s \le k \le m\}$이고, (1)에 의해 $\nu = |N| = m - s + 1$이다. 이 값은 $e = 1, 3, 5, 7$에서 차례로
$$
\begin{aligned}
&4c - (2c + 1) + 1 = 2c, \\
&(4c + 1) - (2c + 1) + 1 = 2c + 1, \\
&(4c + 2) - (2c + 2) + 1 = 2c + 1, \\
&(4c + 3) - (2c + 2) + 1 = 2c + 2
\end{aligned}
$$
이다.

**(3)** 가우스 보조정리의 (4)에 의해 $\left(\frac{2}{p}\right) = (-1)^\nu$이다. (2)에 의해 $\nu$는 $e = 1$이면 $2c$, $e = 7$이면 $2(c + 1)$로 짝수이고, $e = 3$, $5$이면 $2c + 1$로 홀수이다. −1의 르장드르 기호의 (1)에 의해 $e = 1$, $7$이면 $\left(\frac{2}{p}\right) = 1$이고 $e = 3$, $5$이면 $\left(\frac{2}{p}\right) = -1$이다. 네 경우 가운데 정확히 하나가 성립하고 $1 \ne -1$이므로, $\left(\frac{2}{p}\right) = 1$이면 $e$는 $3$이나 $5$가 아니어서 $1$이나 $7$이고, $\left(\frac{2}{p}\right) = -1$이면 $e$는 $3$이나 $5$이다. 마지막 문장은 [[legendre-symbol|르장드르 기호]]의 (1)에 의해 $\left(\frac{2}{p}\right) = 1$인 것이 정확히 $2$가 법 $p$의 이차잉여일 때라는 것이다.

**(4)** 르장드르 기호의 (4)에 의해 $\left(\frac{-2}{p}\right) = \left(\frac{-1}{p}\right)\left(\frac{2}{p}\right)$이다. $p = 8c + e$이므로 $e = 1, 3, 5, 7$에서 차례로 $p = 4(2c) + 1$, $4(2c) + 3$, $4(2c + 1) + 1$, $4(2c + 1) + 3$이고, [[congruence-modulo-n|합동]]의 정의에 의해 $p$는 법 $4$로 차례로 $1$, $3$, $1$, $3$과 합동이다. −1의 르장드르 기호의 (3)에 의해 $\left(\frac{-1}{p}\right)$는 차례로 $1, -1, 1, -1$이고, (3)에 의해 $\left(\frac{2}{p}\right)$는 차례로 $1, -1, -1, 1$이다. 곱은 차례로 $1$, $1$, $-1$, $-1$이다. 네 경우 가운데 정확히 하나가 성립하고 $1 \ne -1$이므로 (3)과 같은 논법으로 진술의 두 "정확히"가 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[p = 17과 p = 11]
($17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이고 $5^2 > 17$, $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이고 $4^2 > 11$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 두 수는 소수입니다.) $p = 17 = 8 \cdot 2 + 1$이면 $c = 2$, $m = 8$이고, $2k > 8$인 $k \in \{1, \dots, 8\}$은 $5, 6, 7, 8$의 네 개로 (2)의 $2c = 4$와 맞습니다. 그래서 $\left(\frac{2}{17}\right) = 1$이고, 실제로 $6^2 = 36 = 2 \cdot 17 + 2$입니다. $p = 11 = 8 \cdot 1 + 3$이면 $c = 1$, $m = 5$이고, $2k > 5$인 $k$는 $3, 4, 5$의 세 개로 $2c + 1 = 3$과 맞으므로 $\left(\frac{2}{11}\right) = -1$입니다. (4)에 의해 $\left(\frac{-2}{11}\right) = 1$이고, 실제로 $3^2 = 9 = 11 - 2$입니다.
:::

:::counterexample[법 9에서 2]
(3)은 법이 소수일 때의 이야기입니다. $9 = 8 \cdot 1 + 1$이므로 $9 \equiv 1 \pmod 8$이지만, $x^2 \equiv 2 \pmod 9$인 정수 $x$는 없습니다. [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 모든 정수 $x$는 $0, 1, \dots, 8$ 가운데 하나인 $y$와 법 $9$로 합동이고, [[congruence-arithmetic|합동의 계산]]의 (5)에 의해 $x^2 \equiv y^2 \pmod 9$입니다. $y^2 = 0, 1, 4, 9, 16, 25, 36, 49, 64$를 $9$로 나눈 나머지는 $0, 1, 4, 0, 7, 7, 0, 4, 1$이어서 $2$가 없습니다. $x^2 \equiv 2$이면 $y^2 \equiv 2$이고 나머지의 (2)에 의해 $y^2$의 나머지가 $2$의 나머지 $2$와 같아야 하므로, 그런 $x$는 없습니다. "$n \equiv 1 \pmod 8$이면 $2$는 법 $n$에서 제곱과 합동이다"는 $n = 9$에서 성립하지 않습니다.
:::

## 확인 질문

:::check[$p = 3$, $5$, $7$에서 (2)의 $N$을 직접 구하고 $c = 0$인 경우의 값과 맞춰 보라.]
($2^2 > 3$, $5 = 2 \cdot 2 + 1$이고 $3^2 > 5$, $7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 세 수는 소수입니다.) 세 경우 모두 $p < 8$이므로 $c = 0$입니다. $p = 3$이면 $m = 1$이고 $2 \cdot 1 > 1$이므로 $N = \{1\}$, $\nu = 1 = 2c + 1$입니다. $p = 5$이면 $m = 2$이고 $2 \cdot 1 = 2$는 $2$보다 크지 않고 $2 \cdot 2 = 4 > 2$이므로 $N = \{2\}$, $\nu = 1 = 2c + 1$입니다. $p = 7$이면 $m = 3$이고 $N = \{2, 3\}$, $\nu = 2 = 2c + 2$입니다. 그래서 $\left(\frac{2}{3}\right) = \left(\frac{2}{5}\right) = -1$, $\left(\frac{2}{7}\right) = 1$이고, 실제로 $3^2 = 9 = 7 + 2$입니다.
:::

:::check[$\left(\frac{-8}{43}\right)$을 구하라.]
($43 = 2 \cdot 21 + 1 = 3 \cdot 14 + 1 = 4 \cdot 10 + 3 = 5 \cdot 8 + 3 = 6 \cdot 7 + 1$이고 $7^2 > 43$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $43$은 소수입니다.) $-8 = 2^2 \cdot (-2)$이고 $43 \nmid 2$이므로 [[legendre-symbol|르장드르 기호]]의 (5)에 의해 $\left(\frac{-8}{43}\right) = \left(\frac{-2}{43}\right)$입니다. $43 = 8 \cdot 5 + 3$이므로 (4)에 의해 이 값은 $1$입니다. 실제로 $11^2 = 121 = 3 \cdot 43 - 8$이므로 $11^2 \equiv -8 \pmod{43}$입니다.
:::
