---
title: 법 p의 이차 합동식
title_en: Quadratic Congruences Modulo p
aliases: [이차 합동식, 법 p의 근의 공식, quadratic congruence, 판별식과 이차 합동식]
kind: theorem
field: number-theory
msc: ["11A15"]
level: undergrad
summary: 홀수인 소수 p 와 p 로 나누어떨어지지 않는 a 에 대하여 ax² + bx + c ≡ 0 (mod p) 의 해가 0 부터 p − 1 까지에 1 + ((b² − 4ac) 의 르장드르 기호) 개 있다는 것을 완전제곱으로 보인다.
requires: [square-roots-modulo-p, legendre-symbol, quadratic-residue, prime-number, divisibility, well-ordering-principle, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, congruence-cancellation, euclids-lemma, residues-modulo-n, group-of-units-modulo-n, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: 4장 머리말 (p.69). 4.5절 Finding Square Roots, 첫 두 문단 (pp.86–87)
    checked: original
    note: "출처는 4장 머리말(p.69)에서 법 n 의 이차 합동식 ax² + bx + c ≡ 0 이 중국인의 나머지 정리와 근의 공식으로 'whether a given integer a is a perfect square modulo a prime p' 라는 물음으로 줄어든다고 적고, 4.5절 첫 문단(p.86)에서 2 ≠ 0 인 체 K 와 a ≠ 0 에 대해 근의 공식 x = (−b ± √(b² − 4ac))/(2a) 를 적은 뒤 'Using Theorem 4.1.7, we can decide whether or not b² − 4ac is a perfect square in Z/pZ, and hence whether or not ax² + bx + c = 0 has a solution in Z/pZ' 라고 쓴다(p.87). 출처는 근의 공식을 적어 두고(p.86) 해를 'the two solutions' 라고 부른다. 이 항목은 법이 소수인 경우만 다루고, 근의 공식 대신 4a 를 곱한 완전제곱 (1)과 x 를 2ax + b 의 나머지로 보내는 전단사로 해의 개수 (2)를 셌다. 판별식이 법 p 로 0 이면 해가 하나라는 것은 (2)의 끝 문장에 적었다. 법 n 을 소수의 거듭제곱으로 줄이는 부분은 싣지 않았다. 확인 질문 '$x^2 + x + 1 \\equiv 0 \\pmod{19}$의 해를 $0$ 이상 $18$ 이하에서 모두 찾아라.'의 판별식 −3 은 출처 연습문제 4.4(p.90, p ≡ 1 (mod 3) 이면 (−3/p) = 1)와 4.10(p.91, n² + n + 1 의 약수)과 같은 대상이고, 4.10 의 답(p.153)이 쓰는 4n² + 4n + 4 = (2n + 1)² + 3 은 (1)을 a = b = c = 1 에 쓴 것과 같은 식이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(예의 합동식 해 재계산, 작은 소수 판정을 진술로 올려 빈틈을 메움). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 홀수인 [[prime-number|소수]]이고, 르장드르 기호 $\left(\frac{a}{p}\right)$는 [[legendre-symbol|르장드르 기호]]의 것이며, 정수의 제곱은 [[congruence-arithmetic|합동의 계산]]의 진술에서 정한 것이다. $a$, $b$, $c$가 정수이고 $p \nmid a$라 하자. $D = b^2 - 4ac$로 두고
$$
\begin{aligned}
M = \{&x \in \mathbb{Z} : 0 \le x \le p - 1 \text{이고} \\
&ax^2 + bx + c \equiv 0 \pmod p\}
\end{aligned}
$$
로 쓴다.

1. (완전제곱) 모든 정수 $x$에 대하여 $4a(ax^2 + bx + c) = (2ax + b)^2 - D$이다. 또 $ax^2 + bx + c \equiv 0 \pmod p$인 것은 정확히 $(2ax + b)^2 \equiv D \pmod p$일 때이다.
2. (해의 개수) $M$은 유한집합이고 $|M| = 1 + \left(\frac{D}{p}\right)$이다. 따라서 $ax^2 + bx + c \equiv 0 \pmod p$인 정수 $x$가 있는 것은 정확히 $\left(\frac{D}{p}\right) \ne -1$일 때이고, $M$이 원소를 하나만 갖는 것은 정확히 $p \mid D$일 때이다.
:::

:::english
Let $p$ be an odd prime, let the Legendre symbol $\left(\frac{a}{p}\right)$ be as in the entry on the Legendre symbol, and let squares of integers be as defined in the statement of the entry on congruence arithmetic. Let $a$, $b$, $c$ be integers with $p \nmid a$. Put $D = b^2 - 4ac$ and write
$$
\begin{aligned}
M = \{&x \in \mathbb{Z} : 0 \le x \le p - 1 \text{ and} \\
&ax^2 + bx + c \equiv 0 \pmod p\}.
\end{aligned}
$$

1. (Completing the square) For every integer $x$, $4a(ax^2 + bx + c) = (2ax + b)^2 - D$. Moreover, $ax^2 + bx + c \equiv 0 \pmod p$ exactly when $(2ax + b)^2 \equiv D \pmod p$.
2. (Number of solutions) $M$ is a finite set and $|M| = 1 + \left(\frac{D}{p}\right)$. Hence there is an integer $x$ with $ax^2 + bx + c \equiv 0 \pmod p$ exactly when $\left(\frac{D}{p}\right) \ne -1$, and $M$ has exactly one element exactly when $p \mid D$.
:::

## 직관

실수의 이차방정식은 양변에 $4a$를 곱해 $(2ax + b)^2 = b^2 - 4ac$로 바꾸면 "판별식이 제곱인가"의 물음이 됩니다. 법 $p$에서도 같은 일을 합니다. 실수에서 $a \ne 0$이 나눗셈을 허락하듯, 법 $p$에서는 $p \nmid a$와 $p$가 홀수라는 것이 $4a$와 $2a$를 법 $p$에서 지울 수 있게 해 줍니다. 그래서 $x$의 합동식은 $y = 2ax + b$에 대한 합동식 $y^2 \equiv D$로 바뀌고, [[square-roots-modulo-p|법 p의 제곱근]]의 (2)가 그 해를 셉니다.

비유가 맞지 않는 곳은 "제곱근"이 실수처럼 하나의 수로 정해지지 않는다는 점입니다. 법 $p$에서는 $D$가 이차잉여이면 제곱근이 $\pm$ 두 눈금이고($p \mid D$이면 $0$ 하나), 이 눈금들이 $x$의 해로 옮겨집니다. $x$를 $2ax + b$의 나머지로 보내는 함수가 $0, \dots, p - 1$을 서로 바꾸기만 하므로 해의 개수가 그대로 유지됩니다. $p \mid a$이면 이 함수가 상수가 되어 세는 방법이 무너집니다. 반례에서 봅니다.

## 증명

:::idea
(1)은 전개해서 확인하고, $4a$가 법 $p$와 서로소이므로 합동식의 소거 법칙으로 양방향을 얻는다. (2)는 $g(x)$를 $2ax + b$를 $p$로 나눈 나머지로 정하면 $g$가 $\{0, \dots, p - 1\}$ 위의 전단사이고 $M$을 $N_D$(법 p의 제곱근의 집합) 위로 보낸다는 것이다.
:::

:::hint
$p \nmid 2$와 $p \nmid a$에서 $p \nmid 4a$를 얻으려면 [[euclids-lemma|유클리드 보조정리]]를 두 번 씁니다. 그 다음 $\gcd(4a, p) = 1$은 [[quadratic-residue|이차잉여]]의 (3)과 [[group-of-units-modulo-n|법 n의 단원군]]의 (1)로 얻을 수 있습니다.
:::

:::hint
$g$가 단사임을 보이면, $\{0, \dots, p - 1\}$에서 자기 자신으로 가는 단사는 전사입니다. [[image-of-finite-set|유한집합의 상]]의 (2)와 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)를 쓰세요.
:::

:::proof
아래에서 $S = \{x \in \mathbb{Z} : 0 \le x \le p - 1\}$이다. (Z1)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z7), (L1)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이다. 합동의 대칭성과 추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계]]의 것이다.

**준비.** [[quadratic-residue|이차잉여]]의 (5)에 의해 $p \ge 3$이다. $p \mid 2$이면 [[prime-number|소수]]의 진술의 "자연수 $n$의 양의 약수 $d$는 $d \le n$"에 의해 $p \le 2$가 되어 (L1)에 어긋나므로 $p \nmid 2$이다. [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \nmid 2a$이고, $4a = 2 \cdot (2a)$이므로 다시 $p \nmid 4a$이다. 이차잉여의 (3)에 의해 $[2a], [4a] \in U(p)$이고, [[group-of-units-modulo-n|법 n의 단원군]]의 (1)에 의해 $\gcd(2a, p) = 1$, $\gcd(4a, p) = 1$이다.

**(1)** 정수의 계산으로
$$
\begin{aligned}
(2ax + b)^2 - D &= 4a^2x^2 + 4abx \\
&\quad + b^2 - b^2 + 4ac \\
&= 4a(ax^2 + bx + c)
\end{aligned}
$$
이다. $f = ax^2 + bx + c$라 하자. $f \equiv 0$이면 [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $4af \equiv 4a \cdot 0 = 0$이므로 $(2ax + b)^2 - D \equiv 0$이고, 합동의 정의에 의해 $p \mid (2ax + b)^2 - D$, 곧 $(2ax + b)^2 \equiv D$이다. 거꾸로 $(2ax + b)^2 \equiv D$이면 같은 까닭으로 $4af \equiv 0 = 0 \cdot 4a$, 곧 $f \cdot (4a) \equiv 0 \cdot (4a)$이고, $\gcd(4a, p) = 1$이므로 [[congruence-cancellation|합동식의 소거 법칙]]에 의해 $f \equiv 0 \pmod p$이다.

**(2)** $S$는 원소를 $p$개 갖는다. 실제로 $i$에 $i - 1$을 대응시키는 함수 $\{1, \dots, p\} \to S$는 전단사이다($1 \le i \le p$이면 $0 \le i - 1 \le p - 1$이고, 거꾸로 $x \in S$의 원상은 $x + 1$ 하나이다).

각 $x \in S$에 $2ax + b$를 $p$로 나눈 나머지 $g(x)$를 대응시키면 [[residues-modulo-n|법 n에 대한 나머지]]의 (1)에 의해 함수 $g : S \to S$이고 $g(x) \equiv 2ax + b \pmod p$이다. $g$는 단사이다. $g(x) = g(y)$이면 $2ax + b \equiv 2ay + b$이고, 양변에서 $b$를 빼면(합동의 계산의 (4)) $x \cdot (2a) \equiv y \cdot (2a)$이며, $\gcd(2a, p) = 1$이므로 소거 법칙에 의해 $x \equiv y$이다. $x$, $y$가 모두 $0$ 이상 $p - 1$ 이하이므로 나머지의 (1)의 유일성에 의해 $x = y$이다. 그러면 [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 상 $g(S)$는 원소를 $p$개 갖고, $g(S) \subseteq S$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $g(S) = S$이다.

$N_D$를 [[square-roots-modulo-p|법 p의 제곱근]]의 집합 $\{y \in S : y^2 \equiv D \pmod p\}$이라 하자. $x \in S$에 대하여, 합동의 계산의 (2)에 의해 $g(x)^2 \equiv (2ax + b)^2$이므로 (1)과 대칭성·추이성에 의해 $x \in M$인 것은 정확히 $g(x) \in N_D$일 때이다. 따라서 상 $g(M)$은 $N_D$에 포함된다. 거꾸로 $y \in N_D$이면 $g(S) = S$이므로 $y = g(x)$인 $x \in S$가 있고, 방금 본 것에 의해 $x \in M$이다. 곧 $g(M) = N_D$이다.

$M \subseteq S$이므로 유한집합의 부분집합의 (1)에 의해 $M$은 유한집합이다. $g$는 단사이므로 $M$ 위에서 단사이고, 유한집합의 상의 (2)와 법 p의 제곱근의 (2)에 의해
$$|M| = |g(M)| = |N_D| = 1 + \left(\frac{D}{p}\right)$$
이다.

끝 문장: 정수 $x$가 $ax^2 + bx + c \equiv 0$을 만족하면 그 나머지 $r$은 $r \equiv x$이므로 합동의 계산의 (1), (2)에 의해 $ar^2 + br + c \equiv ax^2 + bx + c \equiv 0$이고 $r \in M$이다. 거꾸로 $M$의 원소는 그런 정수이다. 따라서 그런 정수가 있는 것은 정확히 $M \ne \emptyset$, 곧 $|M| \ne 0$일 때이고, 르장드르 기호는 $-1$, $0$, $1$ 가운데 하나이므로 이것은 정확히 $\left(\frac{D}{p}\right) \ne -1$일 때이다. 또 $|M| = 1$인 것은 정확히 $\left(\frac{D}{p}\right) = 0$일 때이고, [[legendre-symbol|르장드르 기호]]의 (1)에 의해 이것은 정확히 $p \mid D$일 때이다. $\blacksquare$
:::

## 예시와 반례

:::example[법 17에서 3x² + 2x + 1]
($17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이고 $5^2 > 17$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $17$은 소수입니다.) $a = 3$, $b = 2$, $c = 1$이고 $17 \nmid 3$입니다. $D = 4 - 12 = -8 \equiv 9 = 3^2 \pmod{17}$이므로 $\left(\frac{D}{17}\right) = 1$이고 (2)에 의해 해가 $0$ 이상 $16$ 이하에 둘입니다. 실제로 $3 \cdot 4 + 4 + 1 = 17$, $3 \cdot 9 + 6 + 1 = 34$이므로 $x = 2$, $3$이 해입니다. (1)의 꼴로 보면 $2ax + b = 6x + 2$가 $x = 2$에서 $14 \equiv -3$, $x = 3$에서 $20 \equiv 3$이고, 둘 다 제곱이 $9 \equiv D$입니다.
:::

:::example[법 7에서 판별식이 0인 4x² + 4x + 1]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수입니다.) $D = 16 - 16 = 0$이므로 $7 \mid D$이고 (2)에 의해 해가 하나입니다. $4x^2 + 4x + 1 = (2x + 1)^2$이고, $7 \mid (2x + 1)^2$인 것은 [[euclids-lemma|유클리드 보조정리]]에 의해 정확히 $7 \mid 2x + 1$일 때이므로 $0$ 이상 $6$ 이하에서는 $x = 3$뿐입니다($2 \cdot 3 + 1 = 7$).
:::

:::counterexample[법 7에서 7x² + 2x + 1]
($7 = 2 \cdot 3 + 1$이고 $3^2 > 7$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $7$은 소수입니다.) $p \mid a$이면 (2)가 성립하지 않을 수 있습니다. $a = 7$, $b = 2$, $c = 1$이면 $D = 4 - 28 = -24 \equiv 4 = 2^2 \pmod 7$이므로 $1 + \left(\frac{D}{7}\right) = 2$인데, $7x^2 + 2x + 1 \equiv 2x + 1 \pmod 7$이어서 해는 $2x + 1 \equiv 0$인 $x = 3$ 하나뿐입니다. 증명의 준비에서 $\gcd(4a, p) = 1$을 얻는 단계가 깨지고, $g(x) = 2ax + b$의 나머지는 늘 $2$여서 단사가 아닙니다.
:::

## 확인 질문

:::check[$x^2 + x + 1 \equiv 0 \pmod{19}$의 해를 $0$ 이상 $18$ 이하에서 모두 찾아라.]
($19 = 2 \cdot 9 + 1 = 3 \cdot 6 + 1 = 4 \cdot 4 + 3$이고 $5^2 > 19$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $19$는 소수입니다.) $D = 1 - 4 = -3 \equiv 16 = 4^2 \pmod{19}$이므로 해가 둘입니다. (1)에 의해 $(2x + 1)^2 \equiv 16$이고, 법 p의 제곱근의 (2)의 (ii)에 의해 $2x + 1 \equiv 4$이거나 $2x + 1 \equiv -4$입니다. $2x \equiv 3 \equiv 22$에서 $x \equiv 11$, $2x \equiv -5 \equiv 14$에서 $x \equiv 7$입니다($2$와 $19$는 서로소이므로 소거할 수 있습니다). 실제로 $49 + 7 + 1 = 57 = 3 \cdot 19$, $121 + 11 + 1 = 133 = 7 \cdot 19$입니다.
:::

:::check[$2x^2 + x + 3 \equiv 0 \pmod{17}$에 해가 있는가?]
($17 = 2 \cdot 8 + 1 = 3 \cdot 5 + 2 = 4 \cdot 4 + 1$이고 $5^2 > 17$이므로 [[quadratic-residue|이차잉여]]의 (8)에 의해 $17$은 소수입니다.) $D = 1 - 24 = -23 \equiv 11 \pmod{17}$입니다. $1^2, \dots, 8^2$을 $17$로 나눈 나머지는 $1, 4, 9, 16, 8, 2, 15, 13$이고 $11$은 없으므로 [[quadratic-residue|이차잉여]]의 (6)의 (ii)에 의해 $11$은 이차비잉여입니다. $\left(\frac{D}{17}\right) = -1$이므로 (2)에 의해 해가 없습니다.
:::
