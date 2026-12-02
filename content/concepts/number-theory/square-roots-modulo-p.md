---
title: 법 p의 제곱근
title_en: Square Roots Modulo p
aliases: [법 p에서의 제곱근, x² ≡ a (mod p)의 해, square roots modulo a prime]
kind: theorem
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 소수 p 에 대하여 x² ≡ a (mod p) 의 해가 0 부터 p − 1 까지에 1 + (르장드르 기호) 개 있다는 것과, p 를 4 로 나눈 나머지가 3 이면 이차잉여 a 의 제곱근 하나가 a 의 거듭제곱 하나로 주어진다는 것을 보인다.
requires: [legendre-symbol, quadratic-residue, prime-number, divisibility, even-and-odd, well-ordering-principle, integer-cancellation, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, laws-of-exponents-for-integers, euclids-lemma, residues-modulo-n, set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4.5절 Finding Square Roots, 둘째 문단 (p.87). 4.6절 연습문제 4.7 (p.90)과 그 답 (p.152)
    checked: original
    note: "출처는 4.5절(p.87)에서 p ≡ 3 (mod 4) 이고 a 가 0 이 아닌 이차잉여이면 b = a^((p+1)/4) 가 a 의 제곱근이라는 것을 'b² = a^((p+1)/2) = a^((p−1)/2+1) = (a/p)·a = a' 한 줄로 보이고, 명제 번호를 붙이지 않는다. 이 항목의 (3)은 같은 계산을 p = 4j + 3 의 j 로 a^(j+1) 에 대해 쓰고 이차비잉여와 p | a 의 경우도 함께 적었다. 출처는 p ≡ 1 (mod 4) 의 경우를 몫환 (Z/pZ)[x]/(x² − a) 를 쓰는 확률적 알고리즘으로 다루는데(pp.87–89), 이 항목은 싣지 않았다. (2)의 해의 개수에 대해 출처는 연습문제 4.7 의 답(p.152)에서 'there are either two solutions or no solutions to x² ≡ 5 (mod p)' 라고 쓰고, 출처의 Corollary 4.2.3 의 증명(p.74)은 'x² − 1 has no roots besides +1 and −1' 을 쓴다. 이 항목은 이차잉여의 (4)로 해가 ±x₀ 뿐임을 보이고 0 이상 p − 1 이하의 대표로 셌다. 연습문제 4.7(p.90, x² ≡ 5 (mod 2¹³ − 1) 의 해의 개수)은 (2)의 한 경우를 묻는다. 예시 '법 13에서 해의 개수'의 목록에 든 4² ≡ 3 (mod 13) 은 출처 SAGE Example 4.5.5(p.89)의 find_sqrt(3, 13) 이 내는 제곱근 4, 9 와 같은 값이다. 반례 '법 13에서 10의 4제곱'의 법 13 은 출처가 p ≡ 1 (mod 4) 의 확률적 알고리즘을 보이는 SAGE Example 4.5.3(p.88)과 4.5.5(p.89)의 법과 같다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 합동식 해 재계산, 작은 소수 판정을 진술로 올려 빈틈을 메움). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 홀수인 [[prime-number|소수]]이고, [[quadratic-residue|이차잉여]]의 (5)에 의해 $p = 2m + 1$인 자연수 $m$이 하나 정해진다고 하자. 이차잉여와 이차비잉여는 [[quadratic-residue|이차잉여]]의 뜻이고, 르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이며, 정수의 거듭제곱은 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 것이다. 정수 $a$에 대하여
$$
\begin{aligned}
N_a = \{&x \in \mathbb{Z} : 0 \le x \le p - 1 \\
&\text{이고 } x^2 \equiv a \pmod p\}
\end{aligned}
$$
로 쓴다.

1. (해와 그 대표) 정수 $x$에 대하여 $x^2 \equiv a \pmod p$인 것은 정확히 $x$를 $p$로 나눈 나머지가 $N_a$의 원소일 때이다.
2. (해의 개수) $N_a$는 유한집합이고 $|N_a| = 1 + \left(\frac{a}{p}\right)$이다. 자세히는 다음과 같다.
   - (i) $p \mid a$이면 $N_a = \{0\}$이다.
   - (ii) $a$가 법 $p$의 이차잉여이면 $N_a$의 원소 $x_0$이 있고, $1 \le x_0 \le p - 1$이며 $N_a = \{x_0, p - x_0\}$, $x_0 \ne p - x_0$이다. 또 모든 정수 $x$에 대하여 $x^2 \equiv a \pmod p$인 것은 정확히 $x \equiv x_0$이거나 $x \equiv -x_0 \pmod p$일 때이다.
   - (iii) $a$가 법 $p$의 이차비잉여이면 $N_a = \emptyset$이다.
3. ($p$를 $4$로 나눈 나머지가 $3$일 때) $p = 4j + 3$인 정수 $j \ge 0$이 있다고 하자. 그러면 모든 정수 $a$에 대하여
   $$\bigl(a^{j+1}\bigr)^2 \equiv \left(\frac{a}{p}\right) a \pmod p$$
   이다. 따라서 $a$가 법 $p$의 이차잉여이면 $x = a^{j+1}$은 $x^2 \equiv a \pmod p$를 만족하고, $a$가 법 $p$의 이차비잉여이면 $\bigl(a^{j+1}\bigr)^2 \equiv -a \pmod p$이다.
:::

:::english
Let $p$ be an odd prime, and let $m$ be the natural number with $p = 2m + 1$, determined by item (5) of the entry on quadratic residues. Quadratic residues and nonresidues are as in that entry, the Legendre symbol $\left(\frac{a}{p}\right)$ is as in the entry on the Legendre symbol, and powers of integers are those defined in the statement of the entry on congruence arithmetic. For an integer $a$ write
$$
\begin{aligned}
N_a = \{&x \in \mathbb{Z} : 0 \le x \le p - 1 \\
&\text{and } x^2 \equiv a \pmod p\}.
\end{aligned}
$$

1. (Solutions and their representatives) For an integer $x$, $x^2 \equiv a \pmod p$ exactly when the remainder of $x$ on division by $p$ belongs to $N_a$.
2. (Number of solutions) $N_a$ is a finite set and $|N_a| = 1 + \left(\frac{a}{p}\right)$. In detail:
   - (i) If $p \mid a$, then $N_a = \{0\}$.
   - (ii) If $a$ is a quadratic residue modulo $p$, then $N_a$ has an element $x_0$, with $1 \le x_0 \le p - 1$, $N_a = \{x_0, p - x_0\}$ and $x_0 \ne p - x_0$. Moreover, for every integer $x$, $x^2 \equiv a \pmod p$ exactly when $x \equiv x_0$ or $x \equiv -x_0 \pmod p$.
   - (iii) If $a$ is a quadratic nonresidue modulo $p$, then $N_a = \emptyset$.
3. (When $p$ leaves remainder $3$ on division by $4$) Suppose $p = 4j + 3$ for an integer $j \ge 0$. Then for every integer $a$,
   $$\bigl(a^{j+1}\bigr)^2 \equiv \left(\frac{a}{p}\right) a \pmod p.$$
   Hence if $a$ is a quadratic residue modulo $p$, then $x = a^{j+1}$ satisfies $x^2 \equiv a \pmod p$, and if $a$ is a quadratic nonresidue modulo $p$, then $\bigl(a^{j+1}\bigr)^2 \equiv -a \pmod p$.
:::

## 직관

법 $p$에서 $x^2 \equiv a$를 푸는 것은 $0, 1, \dots, p - 1$의 눈금 가운데 제곱이 $a$의 눈금에 떨어지는 것을 찾는 일입니다. 눈금이 같은 정수는 제곱의 눈금도 같으므로 눈금만 세면 되고((1)), [[quadratic-residue|이차잉여]]의 (4)에 의해 해 $x_0$이 하나 있으면 나머지 해는 $-x_0$의 눈금뿐입니다. $p$가 홀수여서 $x_0$과 $-x_0$의 눈금은 다르므로, 이차잉여에는 해가 둘, $p$의 배수에는 $0$ 하나, 이차비잉여에는 해가 없습니다. 이 세 경우가 르장드르 기호의 값 $1$, $0$, $-1$에 $1$을 더한 수와 맞아떨어집니다((2)).

(3)은 해가 있는지 판정하는 데서 그치지 않고 해 하나를 거듭제곱으로 만들어 줍니다. [[euler-criterion|오일러 판정법]]이 말하는 $a^m \equiv 1$에 $a$를 한 번 더 곱하면 $a^{m+1} \equiv a$이고, $m + 1 = 2(j + 1)$인 정수 $j$가 있으면 $a^{m+1}$은 $a^{j+1}$의 제곱입니다. $m + 1$이 이렇게 짝수인 것이 정확히 $p$를 $4$로 나눈 나머지가 $3$인 경우입니다($p = 4j + 3$이면 $m + 1 = 2j + 2$). 나머지가 $1$인 소수에서는 $m + 1$이 홀수여서 이 방법이 통하지 않습니다. 반례에서 봅니다.

## 증명

:::idea
(1)은 $x$와 그 나머지의 제곱이 합동이라는 것이다. (2)의 (ii)는 해 하나를 $p$로 나눈 나머지 $x_0$을 잡고, 이차잉여의 (4)로 모든 해가 $\pm x_0$과 합동임을 보인 뒤 $0$ 이상 $p - 1$ 이하의 대표를 센다. (3)은 $m = 2j + 1$에서 $\bigl(a^{j+1}\bigr)^2 = a^{m+1} = a^m \cdot a$에 르장드르 기호의 (3)을 쓴 것이다.
:::

:::hint
$x_0$과 $p - x_0$이 같다면 $p = 2x_0$이 됩니다. 이것이 왜 불가능한가요?
:::

:::hint
$p = 4j + 3$일 때 $2m = p - 1 = 4j + 2$이므로 $m = 2j + 1$입니다. $2(j + 1) = m + 1$을 써서 $\bigl(a^{j+1}\bigr)^2$을 $a^m \cdot a$로 바꾸세요.
:::

:::proof
아래에서 "이차잉여의 ($k$)"는 [[quadratic-residue|이차잉여]]의 ($k$), "나머지의 ($k$)"는 [[residues-modulo-n|법 n에 대한 나머지]]의 ($k$), "기호의 ($k$)"는 [[legendre-symbol|르장드르 기호]]의 ($k$)이다. 합동의 대칭성과 추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계]]의 것이다. (Z1)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z7)과 (L1)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이다. [[prime-number|소수]]의 진술에 의해 자연수 $n$의 양의 약수 $d$는 $d \le n$이고, 그래서 $1 \le t \le p - 1$인 정수 $t$는 $p$로 나누어떨어지지 않는다($p \mid t$이면 $p \le t$가 되어 (L1)에 어긋난다).

**(1)** $x$를 $p$로 나눈 나머지를 $r$이라 하면 나머지의 (1)에 의해 $x \equiv r \pmod p$이고 $0 \le r \le p - 1$이며, [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $x^2 \equiv r^2$이다. 대칭성과 추이성에 의해 $x^2 \equiv a$인 것은 정확히 $r^2 \equiv a$일 때이고, $0 \le r \le p - 1$이므로 이것은 정확히 $r \in N_a$일 때이다.

**(2)의 (i)** $p \mid a$이면 $a \equiv 0 \pmod p$이다. $0^2 = 0 \equiv a$이므로 $0 \in N_a$이다. $x \in N_a$이면 $x^2 \equiv a \equiv 0$이므로 $p \mid x \cdot x$이고, [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid x$이다. $0 \le x \le p - 1$이므로 위의 사실에 의해 $x = 0$이다. 따라서 $N_a = \{0\}$이다.

**(2)의 (ii)** $a$가 이차잉여이면 $x^2 \equiv a$인 정수 $x$가 있고, 그 나머지 $x_0$은 (1)에 의해 $N_a$의 원소이다. 이차잉여의 (2)에 의해 $p \nmid x_0$이므로 $x_0 \ne 0$, 곧 $1 \le x_0 \le p - 1$이다. 그러면 $1 \le p - x_0 \le p - 1$이고, $(p - x_0) - (-x_0) = p$이므로 $p - x_0 \equiv -x_0 \pmod p$이다. 이차잉여의 (4)에 의해 $(p - x_0)^2 \equiv x_0^2 \equiv a$이므로 $p - x_0 \in N_a$이다. $x_0 = p - x_0$이면 $p = 2x_0$이 짝수가 되어 $p$가 홀수라는 것과 함께 성립할 수 없으므로([[even-and-odd|짝수와 홀수]]에서 받아들인 사실) $x_0 \ne p - x_0$이다.

정수 $x$가 $x^2 \equiv a$를 만족하면 $x^2 \equiv x_0^2$이고 이차잉여의 (4)에 의해 $x \equiv x_0$이거나 $x \equiv -x_0$이다. 거꾸로 이 둘 가운데 하나이면 이차잉여의 (4)에 의해 $x^2 \equiv x_0^2 \equiv a$이다. 이것이 (ii)의 끝 문장이다. 특히 $y \in N_a$이면 $y \equiv x_0$이거나 $y \equiv -x_0 \equiv p - x_0$이고, $y$, $x_0$, $p - x_0$이 모두 $0$ 이상 $p - 1$ 이하이므로 나머지의 (1)의 유일성에 의해 $y = x_0$이거나 $y = p - x_0$이다. 따라서 $N_a = \{x_0, p - x_0\}$이다.

**(2)의 (iii)** $a$가 이차비잉여이면 정의에 의해 $x^2 \equiv a$인 정수 $x$가 없으므로 $N_a = \emptyset$이다.

**(2)의 첫 문장** 기호의 (1)에 의해 세 경우는 차례로 $\left(\frac{a}{p}\right) = 0, 1, -1$인 경우이고, 이차잉여의 정의의 마지막 문장에 의해 모든 $a$가 셋 가운데 하나에 해당한다. [[finite-set|유한집합]]의 정의에 의해 $\{0\}$은 원소를 $1$개 갖고(값이 $0$인 함수 $\{1\} \to \{0\}$은 전단사), 같은 까닭으로 $\{x_0\}$, $\{p - x_0\}$도 원소를 $1$개씩 가지며, 둘은 $x_0 \ne p - x_0$이어서 서로소이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 $\{x_0, p - x_0\} = \{x_0\} \cup \{p - x_0\}$은 원소를 $2$개 갖는다. finite-set 의 (F2)에 의해 $\emptyset$은 원소를 $0$개 갖는다. 어느 경우에도 $N_a$는 유한집합이고 [[number-of-elements-is-unique|원소의 개수]]의 뜻으로 $|N_a|$는 차례로 $1 = 1 + 0$, $2 = 1 + 1$, $0 = 1 + (-1)$이다.

**(3)** $2m + 1 = p = 4j + 3$이므로 $2m = 2(2j + 1)$이고, [[integer-cancellation|정수 곱셈의 소거 법칙]]의 (2)에 의해 $m = 2j + 1$이다. $j + 1$은 자연수이고 [[laws-of-exponents-for-integers|정수의 지수법칙]]의 (3), (1)에 의해
$$
\begin{aligned}
\bigl(a^{j+1}\bigr)^2 &= a^{2(j+1)} = a^{m+1} \\
&= a^m \cdot a
\end{aligned}
$$
이다. 기호의 (3)에 의해 $a^m \equiv \left(\frac{a}{p}\right)$이고, 합동의 계산의 (2)에 의해 $a^m \cdot a \equiv \left(\frac{a}{p}\right) a \pmod p$이다. 이것이 첫 문장이다. $a$가 이차잉여이면 기호의 (1)에 의해 $\left(\frac{a}{p}\right) = 1$이므로 $\bigl(a^{j+1}\bigr)^2 \equiv a$이고, 이차비잉여이면 $\left(\frac{a}{p}\right) = -1$이므로 $\bigl(a^{j+1}\bigr)^2 \equiv -a$이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 47에서 2의 제곱근]
($47 = 2 \cdot 23 + 1 = 3 \cdot 15 + 2 = 4 \cdot 11 + 3 = 5 \cdot 9 + 2 = 6 \cdot 7 + 5$이고 $7^2 > 47$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $47$은 소수입니다.) $47 = 4 \cdot 11 + 3$이므로 $j = 11$이고 $m = 23$입니다. $2^6 = 64 = 47 + 17$, $2^{12} = (2^6)^2 \equiv 17^2 = 289 = 6 \cdot 47 + 7$이므로 $2^{12} \equiv 7$이고, $7^2 = 49 \equiv 2 \pmod{47}$입니다. (3)에 의해 $2$가 이차잉여이면 $x = 2^{12}$이 제곱근이어야 하는데, 실제로 그렇습니다. 그래서 $2$는 법 $47$의 이차잉여이고 (2)의 (ii)에 의해 $N_2 = \{7, 40\}$입니다.
:::

:::example[법 13에서 해의 개수]
($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $13$은 소수입니다.) 법 $13$의 이차잉여 가운데 $\{1, \dots, 12\}$ 안의 것은 $1^2, \dots, 6^2$의 나머지 $1, 4, 9, 3, 12, 10$입니다([[quadratic-residue|이차잉여]]의 (6)). $a = 10$이면 $6^2 = 36 = 2 \cdot 13 + 10$이므로 $N_{10} = \{6, 7\}$이고($7 = 13 - 6$), $a = 26$이면 $13 \mid 26$이므로 $N_{26} = \{0\}$이며, $a = 2$는 이차비잉여이므로 $N_2 = \emptyset$입니다. 원소의 개수 $2$, $1$, $0$이 $1 + 1$, $1 + 0$, $1 + (-1)$과 맞습니다.
:::

:::counterexample[법 13에서 10의 4제곱]
($13 = 2 \cdot 6 + 1 = 3 \cdot 4 + 1$이고 $4^2 > 13$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $13$은 소수입니다.) (3)은 $p$를 $4$로 나눈 나머지가 $3$일 때만 말합니다. $13 = 4 \cdot 3 + 1$에서 $j = 3$으로 같은 모양의 $a^{j+1} = a^4$을 $a = 10$에 써 보면 $10^2 = 100 = 7 \cdot 13 + 9$, $10^4 \equiv 9^2 = 81 = 6 \cdot 13 + 3$이고 $3^2 = 9 \not\equiv 10 \pmod{13}$입니다. $10$은 이차잉여인데($6^2 \equiv 10$) 이 수는 제곱근이 아닙니다. $p = 13$에서는 $m + 1 = 7$이 홀수여서 증명의 $a^{m+1}$을 제곱으로 쓰는 단계가 없습니다.
:::

## 확인 질문

:::check[(3)을 써서 $x^2 \equiv 7 \pmod{19}$의 해를 $0$ 이상 $18$ 이하에서 모두 찾아라.]
($19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이고 $5^2 > 19$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $19$는 소수입니다.) $19 = 4 \cdot 4 + 3$이므로 $j = 4$이고 $x = 7^5$을 봅니다. $7^2 = 49 = 2 \cdot 19 + 11$, $7^4 \equiv 11^2 = 121 = 6 \cdot 19 + 7$, $7^5 \equiv 7 \cdot 7 = 49 \equiv 11$입니다. $11^2 = 121 \equiv 7 \pmod{19}$이므로 $7$은 이차잉여이고 $11$이 해입니다. (2)의 (ii)에 의해 해는 $11$과 $19 - 11 = 8$의 둘입니다.
:::

:::check[홀수인 소수 $p$에서 $x^2 \equiv a \pmod p$의 해가 $0$ 이상 $p - 1$ 이하에 셋 있을 수 있는가?]
없습니다. (2)에 의해 $|N_a| = 1 + \left(\frac{a}{p}\right)$이고 르장드르 기호는 $-1$, $0$, $1$ 가운데 하나이므로 해의 개수는 $0$, $1$, $2$ 가운데 하나입니다.
:::
