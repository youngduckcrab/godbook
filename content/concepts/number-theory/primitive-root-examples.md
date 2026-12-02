---
title: 원시근의 예
title_en: Examples of Primitive Roots
aliases: [법 23의 원시근, 법 21에는 원시근이 없다, examples of primitive roots]
kind: proposition
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 법 23에서 2의 위수는 11이고 7은 원시근이며, 1 이상 22 이하의 원시근은 5, 7, 10, 11, 14, 15, 17, 19, 20, 21의 열 개이다. 법 21에서는 서로소인 모든 수의 여섯제곱이 1과 합동이어서 원시근이 없다.
requires: [prime-number, well-ordering-principle, divisibility, division-theorem, euclids-lemma, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, coprime-to-modulus, euler-phi-function, laws-of-exponents-for-integers, fermats-little-theorem, subset-of-finite-set, group-of-units-modulo-n, cyclic-subgroup, order-modulo-n, primitive-root-modulo-n, number-of-primitive-roots, primitive-root-test]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.5절, SAGE Example 2.5.2, p.40; 2.5.2절, Example 2.5.9, Example 2.5.10, Proposition 2.5.12, Example 2.5.13, p.43; 2.5.4절, Algorithm 2.5.16, p.44; 3.2.1절 The Discrete Log Problem, 법 23 의 예, p.53; 3.2.2절, Proposition 3.2.4 뒤 문단, p.55; 2.6절, 연습문제 2.18 의 답, p.151"
    checked: original
    note: "출처 2.5절이 드는 원시근의 예는 법 13 의 2(Example 2.5.9), 법 17 의 여덟 원시근과 법 9 의 2, 5(Example 2.5.13), 원시근이 없는 법 8(Example 2.5.10, Example 2.5.13), p < 20 인 소수의 가장 작은 원시근(SAGE Example 2.5.2)이다. 출처 3.2.1절(p.53)은 법 23 에서 밑 5 의 거듭제곱으로 이산로그의 예를 든다. (1)의 7 이 원시근이라는 것은 출처 Algorithm 2.5.16(p.44)의 판정을 법 23 에서 손으로 돌린 것과 같은 발상이고, (2)는 출처 Example 2.5.13(p.43)이 법 17 의 원시근을 늘어놓는 것과 같은 발상이며 (2)의 가장 작은 원소 5 는 출처 3.2.1절이 법 23 에서 쓰는 밑과 같은 수이다. (3)은 출처 Example 2.5.10(p.43, (Z/8Z)* 의 원소의 위수가 모두 2 를 나눈다)과 같은 발상이고 법이 다르다. (3)의 증명에서 법 3 과 서로소인 수의 제곱이 1 과 합동이라는 것은 출처 연습문제 2.18 의 답(p.151, p ≡ 1 또는 2 (mod 3) 이면 p² ≡ 1 (mod 3))과 같은 계산이다. 예시 '법 23에서 −2'는 출처 3.2.2절의 Proposition 3.2.4 뒤 문단(p.55, '2 의 위수가 (p − 1)/2 이면 −2 의 위수는 p − 1')과 같은 발상이다. 이 항목은 출처의 위수 판정을 소수 판정 없이 쓴다: φ(23) = 22 와 φ(21) = 12 를 위수와 P_n 의 셈으로 얻는다. 확인 질문 '법 $23$에서 $7^k \\equiv 2$인 $0 \\le k \\le 21$은 무엇이고, 그 $k$로 $2$가 원시근이 아님을 어떻게 알 수 있는가?'는 출처 3.2.1절(p.53)이 법 23 에서 밑 5 의 거듭제곱을 늘어놓으며 b² = 2 를 적는 것과 같은 대상(법 23 에서 2 와 합동인 거듭제곱의 지수)을 다룬다. 확인 질문 '법 $23$의 원시근 가운데 가장 작은 자연수는 무엇인가?'는 출처 SAGE Example 2.5.2(p.40)의 primitive_root 명령과 Algorithm 2.5.16(p.44)이 내는 값(가장 작은 양의 원시근)과 같은 물음이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(법 23 의 원시근 수와 2 의 위수 11, 법 21 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$\operatorname{ord}_n$은 [[order-modulo-n|법 n에서의 위수]], 원시근은 [[primitive-root-modulo-n|법 n의 원시근]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]]의 것이다.

1. (법 $23$) $\varphi(23) = 22$이다. $\operatorname{ord}_{23}(2) = 11$이고 $\operatorname{ord}_{23}(7) = 22$이다. 따라서 $7$은 법 $23$의 원시근이고 $2$는 원시근이 아니다.
2. (법 $23$의 원시근 전체) $1 \le r \le 22$인 정수 $r$ 가운데 법 $23$의 원시근은 정확히 $5, 7, 10, 11, 14, 15, 17, 19, 20, 21$이다.
3. (법 $21$) $\varphi(21) = 12$이고, $\gcd(x, 21) = 1$인 모든 정수 $x$에서 $x^6 \equiv 1 \pmod{21}$이다. 따라서 법 $21$의 원시근은 없고 $U(21)$은 순환군이 아니다.
:::

:::english
The order $\operatorname{ord}_n$ is that of the entry on the order modulo $n$, primitive roots are those of the entry on primitive roots modulo $n$, $\varphi$ is Euler's phi function, and $U(n)$ is the group of units modulo $n$.

1. (Modulus $23$) $\varphi(23) = 22$. Moreover $\operatorname{ord}_{23}(2) = 11$ and $\operatorname{ord}_{23}(7) = 22$. Hence $7$ is a primitive root modulo $23$ and $2$ is not.
2. (All primitive roots modulo $23$) The integers $r$ with $1 \le r \le 22$ that are primitive roots modulo $23$ are exactly $5, 7, 10, 11, 14, 15, 17, 19, 20, 21$.
3. (Modulus $21$) $\varphi(21) = 12$, and $x^6 \equiv 1 \pmod{21}$ for every integer $x$ with $\gcd(x, 21) = 1$. Hence there is no primitive root modulo $21$ and $U(21)$ is not cyclic.
:::

## 직관

원시근이 있는지, 어느 수가 원시근인지는 계산해 보아야 압니다. 법 $23$에서는 [[primitive-root-test|원시근 판정법]]으로 거듭제곱 두 개($7^2$과 $7^{11}$)만 계산해 $7$이 원시근임을 알 수 있고, 원시근 하나를 알면 [[number-of-primitive-roots|원시근의 개수]]에 의해 나머지는 지수가 $22$와 서로소인 거듭제곱으로 모두 얻어집니다.

법 $21 = 3 \cdot 7$에서는 법 $3$과 법 $7$에서 따로 보면 여섯제곱이 늘 $1$과 합동이고, 두 법을 합치면 법 $21$에서도 그렇습니다. 그래서 위수가 $6$을 넘는 수가 없고, $\varphi(21) = 12$에 이르지 못합니다.

## 증명

:::idea
(1)은 원시근 판정법의 (1)을 $e = 22$에 쓰고 $2$의 위수는 $2 \equiv 7^{14}$와 거듭제곱의 위수 공식으로 구하며, $\varphi(23)$은 위수가 $\varphi(23)$ 이하라는 것과 $P_{23} \subseteq \{1, \dots, 22\}$로 끼워 얻는다. (2)는 원시근의 개수의 (3), (3)은 법 $3$과 법 $7$의 페르마의 소정리를 법 $21$로 합친다.
:::

:::hint
$7$의 거듭제곱 $7^0, \dots, 7^{21}$을 $23$으로 나눈 나머지를 모두 적어 둔다.
:::

:::proof
아래에서 "위수의 ($k$)"는 [[order-modulo-n|법 n에서의 위수]]의 ($k$), "판정법의 ($k$)"는 [[primitive-root-test|원시근 판정법]]의 ($k$)이다. 거듭제곱의 나머지는 앞의 나머지에 밑을 곱해 다시 나누어 얻는다([[laws-of-exponents-for-integers|정수의 지수법칙]]의 (1)과 [[congruence-arithmetic|합동의 계산]]의 (2)).

**작은 소수.** $3 = 2 \cdot 1 + 1$, $7 = 2 \cdot 3 + 1$, $11 = 2 \cdot 5 + 1 = 3 \cdot 3 + 2$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 3$, $2 \nmid 7$, $2 \nmid 11$, $3 \nmid 11$이다. $3$, $7$, $11$의 양의 약수 $d$는 [[prime-number|소수]]의 진술에 의해 그 수 이하이다. $7 = dc$이고 $2 \le d \le 6$이면 $c \ge 2$이고 $d$, $c$가 둘 다 $3$ 이상이면 $dc \ge 9$이므로 $d$나 $c$가 $2$여야 하는데 $2 \nmid 7$이다. $11 = dc$이고 $2 \le d \le 10$이면 같은 방법으로 $d$나 $c$가 $2$나 $3$이어야 하는데($4 \cdot 4 = 16 > 11$) 그렇지 않다. 따라서 $3$, $7$, $11$은 소수이다($3$은 양의 약수가 $1$, $3$뿐이다).

**(1)** $7$의 거듭제곱을 $23$으로 나눈 나머지는 $k = 0, 1, \dots, 22$에 대하여
$$
\begin{aligned}
&1,\ 7,\ 3,\ 21,\ 9,\ 17,\ 4,\ 5, \\
&12,\ 15,\ 13,\ 22,\ 16,\ 20,\ 2, \\
&14,\ 6,\ 19,\ 18,\ 11,\ 8,\ 10,\ 1
\end{aligned}
$$
이다(예를 들어 $7 \cdot 7 = 49 = 23 \cdot 2 + 3$, $22 \cdot 7 = 154 = 23 \cdot 6 + 16$, $10 \cdot 7 = 70 = 23 \cdot 3 + 1$). 특히 $7^2 \equiv 3$, $7^{11} \equiv 22 \equiv -1$, $7^{22} \equiv 1 \pmod{23}$이다. $7^{22} - 1 = 23q$이면 $1 = 7 \cdot 7^{21} - 23q$이므로 $7$과 $23$의 양의 공약수는 $1$을 나누어 $1$이고, $\gcd(7, 23) = 1$이다.

$22$의 소인수 $\ell$은 $\ell \mid 2 \cdot 11$이므로 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $\ell \mid 2$이거나 $\ell \mid 11$이고, $\ell \ge 2$이며 $2$와 $11$이 소수이므로 $\ell = 2$이거나 $\ell = 11$이다. $22 = 2 \cdot 11 = 11 \cdot 2$이고, $7^{11} \equiv 22$와 $7^2 \equiv 3$은 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 법 $23$에서 $1$과 합동이 아니다. 판정법의 (1)에 의해 $\operatorname{ord}_{23}(7) = 22$이다.

위수의 (4)에 의해 $22 \le \varphi(23)$이다. 오일러 피 함수의 (1)과 (3)에 의해 $P_{23} \subseteq \{1, \dots, 22\}$이고 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\varphi(23) \le 22$이므로, [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $\varphi(23) = 22$이다. 따라서 $7$은 원시근이다.

$2$의 거듭제곱은 위의 표에서 $7^{14} \equiv 2$이므로 위수의 (6)으로 셀 수 있다. $\gcd(14, 22) = 2$이고($14 = 2 \cdot 7$, $22 = 2 \cdot 11$이고, $14$와 $22$의 공약수는 $22 - 14 = 8$과 $14 - 8 = 6$, $8 - 6 = 2$를 나누며 $2$는 공약수이다) $22 = 2 \cdot 11$이므로, 위수의 (6)과 (5)에 의해 $\operatorname{ord}_{23}(2) = \operatorname{ord}_{23}(7^{14}) = 11$이다. $11 \ne 22$이므로 $2$는 원시근이 아니다.

**(2)** [[number-of-primitive-roots|원시근의 개수]]의 (3)을 $g = 7$에 쓰면, 정수 $h$가 원시근인 것은 정확히 $h \equiv 7^k$이고 $0 \le k \le 21$, $\gcd(k, 22) = 1$인 $k$가 있을 때이다. $0 \le k \le 21$에서 $0$을 포함한 짝수는 $22$와 공약수 $2$를, $11$은 공약수 $11$을 가진다. 남는 $1, 3, 5, 7, 9, 13, 15, 17, 19, 21$은
$$
\begin{aligned}
&3 \cdot 15 = 45,\ 5 \cdot 9 = 45,\ 7 \cdot 19 = 133, \\
&13 \cdot 17 = 221,\ 21 \cdot 21 = 441
\end{aligned}
$$
이 모두 $22$의 배수에 $1$을 더한 것이어서 $22$와 서로소이다. 이 $k$에 대한 $7^k$의 나머지는 위의 표에서 차례로 $7, 21, 17, 5, 15, 20, 14, 19, 10, 11$이다. $1 \le h \le 22$인 원시근 $h$는 이 열 수 가운데 하나와 합동이고, 두 수가 모두 $0$ 이상 $22$ 이하이므로 법과 서로소인 수의 성질의 (5)에 의해 그 수와 같다. 거꾸로 이 열 수는 모두 원시근이다.

**(3)** $1$ 이상 $21$ 이하에서 $3$의 배수 $3, 6, \dots, 21$과 $7$, $14$는 $21$과 공약수를 가진다. 남는 $1, 2, 4, 5, 8, 10, 11, 13, 16, 17, 19, 20$은
$$
\begin{aligned}
&2 \cdot 11 = 22,\ 4 \cdot 16 = 64,\ 5 \cdot 17 = 85, \\
&8 \cdot 8 = 64,\ 10 \cdot 19 = 190, \\
&13 \cdot 13 = 169,\ 20 \cdot 20 = 400
\end{aligned}
$$
이 모두 $21$의 배수에 $1$을 더한 것이어서 $21$과 서로소이다. 따라서 $\varphi(21) = 12$이다.

$\gcd(x, 21) = 1$이라 하자. $21 = 3 \cdot 7$이고 $3$과 $7$의 양의 공약수는 $7 - 3 \cdot 2 = 1$을 나누므로 $\gcd(3, 7) = 1$이고, 위수의 (8)에 의해 $\gcd(x, 3) = \gcd(x, 7) = 1$이다. 그러므로 $3 \nmid x$, $7 \nmid x$이고 $3$, $7$은 소수이므로 [[fermats-little-theorem|페르마의 소정리]]의 1에 의해 $x^2 \equiv 1 \pmod 3$, $x^6 \equiv 1 \pmod 7$이다. 정수의 지수법칙의 (6)에 의해 $x^6 = x^{2 \cdot 3} \equiv 1 \pmod 3$이고, 위수의 (8)에 의해 $x^6 \equiv 1 \pmod{21}$이다. 위수의 (2)에 의해 $\operatorname{ord}_{21}(x) \mid 6$이고, 소수의 진술에 의해 $\operatorname{ord}_{21}(x) \le 6 < 12 = \varphi(21)$이므로 $x$는 원시근이 아니다. [[primitive-root-modulo-n|법 n의 원시근]]의 (2)에 의해 $U(21)$은 순환군이 아니다.
:::

## 예시와 반례

:::example[법 23에서 −2]
(1)에서 $\operatorname{ord}_{23}(2) = 11$이고, $-1 \equiv 22 \equiv 7^{11}$입니다. 그러면 $-2 \equiv 7^{11} \cdot 7^{14} = 7^{25} \equiv 7^{3} \pmod{23}$입니다([[order-modulo-n|법 n에서의 위수]]의 (3), $25 \equiv 3 \pmod{22}$). $\gcd(3, 22) = 1$이므로 [[number-of-primitive-roots|원시근의 개수]]의 (2)에 의해 $-2$는 원시근이고, 실제로 $-2 \equiv 21$은 (2)의 목록에 있습니다. 위수가 $11$인 $2$에 위수가 $2$인 $-1$을 곱해 위수가 $22$인 수를 얻은 것입니다.
:::

:::counterexample[법 21에서 2의 위수]
(3)에서 위수는 $6$을 넘지 못하고, 실제로 $6$이 되는 수는 있습니다. $2^6 = 64 = 21 \cdot 3 + 1$에서 $1 = 2 \cdot 2^5 - 21 \cdot 3$이므로 $\gcd(2, 21) = 1$입니다. $2^2 = 4$, $2^3 = 8$은 법 $21$에서 $1$과 합동이 아닙니다([[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)). [[order-modulo-n|법 n에서의 위수]]의 (2)에 의해 $\operatorname{ord}_{21}(2)$는 $6$을 나누고 $2$도 $3$도 나누지 않으므로($6 = 4 \cdot 1 + 2 = 5 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $6$의 양의 약수는 $1, 2, 3, 6$이고, 그 가운데 $1$, $2$, $3$은 $2$나 $3$을 나눕니다) $6$입니다. 위수가 가장 큰 수의 위수 $6$도 $\varphi(21) = 12$의 절반에 그칩니다.
:::

## 확인 질문

:::check[법 $23$에서 $7^k \equiv 2$인 $0 \le k \le 21$은 무엇이고, 그 $k$로 $2$가 원시근이 아님을 어떻게 알 수 있는가?]
$k = 14$입니다((1)의 증명의 표에서 $7^{14} \equiv 2$). [[primitive-root-modulo-n|법 n의 원시근]]의 (3)의 (ii)에 의해 이런 $k$는 하나뿐입니다. $\gcd(14, 22) = 2 \ne 1$이므로 [[number-of-primitive-roots|원시근의 개수]]의 (3)에 의해 $2$는 원시근이 아닙니다.
:::

:::check[법 $23$의 원시근 가운데 가장 작은 자연수는 무엇인가?]
$5$입니다. (2)에 의해 $1$ 이상 $22$ 이하의 원시근 가운데 가장 작은 것은 $5$이고, $23$ 이상인 원시근은 $5$보다 큽니다.
:::
