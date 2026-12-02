---
title: 일차 합동식의 해의 개수
title_en: Number of Solutions of a Linear Congruence
aliases: [일차 합동식의 해, 일차 합동식의 해 전체, number of solutions of ax ≡ b (mod n)]
kind: theorem
field: number-theory
msc: ["11A07"]
level: undergrad
summary: 자연수 n과 정수 a, b에서 d = gcd(a, n)이 b를 나누면 ax ≡ b (mod n)은 a, b, n을 d로 나눈 합동식과 같고, 해는 한 해와 법 n/d로 합동인 정수 전체이며, 0 이상 n − 1 이하에 정확히 d개 있다. d가 b를 나누지 않으면 해가 없다.
requires: [even-and-odd, prime-number, well-ordering-principle, divisibility, integer-cancellation, greatest-common-divisor, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, congruence-cancellation, residues-modulo-n, linear-congruence-solvability, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, order-of-a-power]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "2.1.1절 Linear Equations Modulo n, Proposition 2.1.13 (Units)와 그 뒤 문단(2x ≡ 2 (mod 4) 의 두 해), p.24; Proposition 2.1.15 (Solvability)와 그 증명, p.25; 2.6절, 연습문제 2.5, p.45; Proposition 2.1.10 (Cancellation), p.23; Definition 2.1.11 앞 문단, Example 2.1.14, p.24; 2.3.1절, Proposition 2.3.1 의 증명, p.32"
    checked: original
    note: "출처 Proposition 2.1.13 은 gcd(a, n) = 1 이면 ax ≡ b (mod n) 의 해가 있고 법 n 으로 하나뿐이라고 진술하며, 이것은 (5)와 같은 내용이다. 출처 p.24 의 문단은 gcd(a, n) ≠ 1 이면 해가 없을 수도 있다고 하고, 2x ≡ 2 (mod 4) 에는 법 4 로 해가 둘 이상(x = 1, x = 3) 있다고 적는다. 이것은 (4)를 d = 2 인 경우에 본 것과 같다. 출처 Proposition 2.1.15 의 증명은 g = gcd(a, n) 이 b 를 나누면 n | (ax − b) 가 n/g | (a/g)x − b/g 와 같다고 하여 ax ≡ b (mod n) 을 (a/g)x ≡ b/g (mod n/g) 로 바꾼다. (2)는 이것과 같은 발상이고, 이 사이트는 나눗셈 기호 대신 n = d·n′, a = d·a′, b = d·b′ 의 곱으로 쓴다. (3)과 (4)의 증명은 이 사이트가 쓴 것이다. (3)은 출처 연습문제 2.5(p.45)가 ax + by = d 의 해가 모두 x + c·b/d 꼴이라는 것을 묻는 것과 같은 발상(해들이 b/d 의 배수만큼씩 다르다)이다. (5)는 출처 p.24 의 Definition 2.1.11 앞 문단이 aa′ ≡ 1 (mod n) 이면 ax ≡ b (mod n) 의 해가 x ≡ a′b 하나라고 적는 것, Example 2.1.14(p.24, 2x ≡ 3 (mod 7) 의 해 5)와 같은 경우이고, 출처 p.24 의 문단이 드는 2x ≡ 1 (mod 4) 에 해가 없다는 것은 (1)의 경우이다. 출처 Proposition 2.3.1 의 증명(p.32)도 (a/g)x ≡ 1 (mod b/g) 로 공약수를 나누어 푼다. 반례 '법 6에서 4를 지운 합동식'은 출처 Proposition 2.1.10(Cancellation, p.23)이 소거에 gcd(c, n) = 1 을 가정하는 것과 같은 조건을 다룬다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(일차 합동식의 해의 개수가 출처에 없다는 것을 출처 2.1.1·2.3절 검색으로 대조). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$n$이 자연수이고 $a$, $b$가 정수라 하자. $n \ne 0$이므로 $d = \gcd(a, n)$이 정해지고([[greatest-common-divisor|최대공약수]]), 최대공약수의 (i)에 의해 $d$는 자연수이다. [[order-of-a-power|거듭제곱의 위수]]의 (2)에 의해 $n = d \cdot n'$, $a = d \cdot a'$인 정수 $n'$, $a'$이 하나씩 있고, $n'$은 자연수이며 $\gcd(n', a') = 1$이다. 합동은 [[congruence-modulo-n|합동]], 정수를 자연수로 나눈 나머지는 [[residues-modulo-n|법 n에 대한 나머지]], 원소를 $m$개 갖는다와 원소의 개수 $|S|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 뜻이다.
$$
\begin{aligned}
S = \{&x \in \mathbb{Z} : 0 \le x \le n - 1 \\
&\text{이고 } ax \equiv b \pmod n\}
\end{aligned}
$$
로 둔다.

1. (해가 없는 경우) $d \nmid b$이면 $ax \equiv b \pmod n$인 정수 $x$는 없고, $S = \emptyset$이다.
2. (공약수로 나누기) $d \mid b$이면 $b = d \cdot b'$인 정수 $b'$이 하나 있다. 그러면 $\gcd(a', n') = 1$이고, 모든 정수 $x$에 대하여 $ax \equiv b \pmod n$인 것은 정확히 $a'x \equiv b' \pmod{n'}$일 때이다.
3. (해 전체) $d \mid b$이면 $ax_0 \equiv b \pmod n$인 정수 $x_0$이 있다. 그런 $x_0$ 하나를 잡으면, 정수 $x$가 $ax \equiv b \pmod n$을 만족하는 것은 정확히 $x \equiv x_0 \pmod{n'}$일 때이다.
4. (해의 개수) $d \mid b$이고 $x_0$이 (3)의 해이며 $r$이 $x_0$을 $n'$으로 나눈 나머지라 하자. 그러면 각 $j \in \{1, \dots, d\}$에 정수 $r + (j - 1)n'$을 대응시키는 함수 $f : \{1, \dots, d\} \to S$가 정해지고, $f$는 전단사이다. 따라서 $S$는 유한집합이고 $|S| = d$이다.
5. (서로소인 경우) $\gcd(a, n) = 1$이면 $ax \equiv b \pmod n$인 정수 $x$가 있고, 그런 두 정수는 법 $n$으로 합동이며, $|S| = 1$이다.
:::

:::english
Let $n$ be a natural number and let $a$, $b$ be integers. Since $n \ne 0$, $d = \gcd(a, n)$ is defined, and by (i) of the entry on the greatest common divisor $d$ is a natural number. By (2) of the entry on the order of a power there are unique integers $n'$, $a'$ with $n = d \cdot n'$ and $a = d \cdot a'$; moreover $n'$ is a natural number and $\gcd(n', a') = 1$. Congruence is that of the entry on congruence, the remainder of an integer on division by a natural number is that of the entry on residues modulo $n$, and "has $m$ elements" and the number of elements $|S|$ are as in the entries on finite sets and on the uniqueness of the number of elements. Put
$$
\begin{aligned}
S = \{&x \in \mathbb{Z} : 0 \le x \le n - 1 \\
&\text{and } ax \equiv b \pmod n\}.
\end{aligned}
$$

1. (No solution) If $d \nmid b$, there is no integer $x$ with $ax \equiv b \pmod n$, and $S = \emptyset$.
2. (Dividing by the common divisor) If $d \mid b$, there is a unique integer $b'$ with $b = d \cdot b'$. Then $\gcd(a', n') = 1$, and for every integer $x$, $ax \equiv b \pmod n$ exactly when $a'x \equiv b' \pmod{n'}$.
3. (All solutions) If $d \mid b$, there is an integer $x_0$ with $ax_0 \equiv b \pmod n$. Fixing one such $x_0$, an integer $x$ satisfies $ax \equiv b \pmod n$ exactly when $x \equiv x_0 \pmod{n'}$.
4. (Number of solutions) Suppose $d \mid b$, let $x_0$ be a solution as in (3), and let $r$ be the remainder of $x_0$ on division by $n'$. Then assigning to each $j \in \{1, \dots, d\}$ the integer $r + (j - 1)n'$ defines a function $f : \{1, \dots, d\} \to S$, and $f$ is a bijection. Hence $S$ is a finite set and $|S| = d$.
5. (The coprime case) If $\gcd(a, n) = 1$, there is an integer $x$ with $ax \equiv b \pmod n$, any two such integers are congruent modulo $n$, and $|S| = 1$.
:::

## 직관

일차 합동식 $ax \equiv b \pmod n$은 [[linear-congruence-solvability|일차 합동식이 풀릴 조건]]에 의해 $d = \gcd(a, n)$이 $b$를 나눌 때만 풀립니다. 이 항목은 풀릴 때 해가 몇 개인지를 셉니다. $a$, $b$, $n$이 모두 $d$의 배수이므로 셋을 $d$로 나눈 합동식 $a'x \equiv b' \pmod{n'}$을 얻고((2)), 이제는 $a'$과 $n'$이 서로소이므로 $a'$을 소거할 수 있습니다. 그래서 해는 한 해 $x_0$과 법 $n'$으로 합동인 정수 전체입니다((3)).

해를 법 $n$으로 세면 법 $n'$으로 하나인 해가 $d$개로 갈라집니다. 길이 $n$인 띠를 길이 $n'$인 칸 $d$개로 나누고 칸마다 같은 자리에 표시를 하나씩 하는 것에 비유할 수 있습니다. 띠는 $0$ 이상 $n - 1$ 이하의 정수, 칸 안의 자리는 $n'$으로 나눈 나머지 $r$이고, 표시한 자리 $r, r + n', \dots, r + (d - 1)n'$이 해입니다((4)). 칸이 $d$개이므로 해도 $d$개입니다.

$d = 1$이면 $n' = n$이어서 칸이 하나뿐이고 해는 법 $n$으로 하나입니다((5)). $a = 0$이면 $d = n$이고 $n'= 1$이어서, $n \mid b$일 때 모든 정수가 해이고 $S$는 $0$부터 $n - 1$까지의 $n$개 전부입니다.

## 증명

:::idea
$ax - b = d(a'x - b')$이므로 $n = dn'$이 $ax - b$를 나누는 것은 $n'$이 $a'x - b'$을 나누는 것과 같다. $a'$과 $n'$이 서로소이므로 소거 법칙으로 해가 법 $n'$으로 하나로 정해지고, $0$ 이상 $n - 1$ 이하에서는 $r + qn'$($0 \le q \le d - 1$) 꼴만 남는다.
:::

:::hint
$x$가 $S$의 원소이면 $x - r = qn'$인 정수 $q$가 있다. $q \le -1$이거나 $q \ge d$이면 $x$가 $0$ 이상 $n - 1$ 이하일 수 없음을 부등식으로 보인다.
:::

:::proof
아래에서 (Z1)–(Z3)은 [[prime-number|소수]]의 진술, (Z5)–(Z7)과 (L1), (L3)은 [[well-ordering-principle|정렬 원리]]의 진술의 것이고, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. 합동의 정의에 의해 정수 $u$, $v$와 자연수 $m$에 대하여 $u \equiv v \pmod m$인 것은 정확히 $m \mid (u - v)$일 때이고([[congruence-modulo-n|합동]]), 합동의 반사성·대칭성·추이성은 [[congruence-is-an-equivalence-relation|합동은 동치관계이다]]의 것이다. $d$와 $n'$은 자연수이므로 $d \ne 0$, $n' \ne 0$, $d > 0$, $n' > 0$이다.

**(1)** $ax \equiv b \pmod n$인 정수 $x$가 있다면 [[linear-congruence-solvability|일차 합동식이 풀릴 조건]]의 1에 의해 $d \mid b$이다. 따라서 $d \nmid b$이면 그런 $x$는 없고, $S$의 원소도 없다.

**(2)** $d \mid b$이므로 [[divisibility|나누어떨어짐]]의 정의에 의해 $b = d \cdot b'$인 정수 $b'$이 있고, $d \cdot b' = d \cdot b''$이면 $d \ne 0$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 2에 의해 $b' = b''$이다. 최대공약수의 (ii)에 의해 $\gcd(a', n') = \gcd(n', a') = 1$이다.

정수 $x$에 대하여 분배법칙으로 $ax - b = d a' x - d b' = d(a'x - b')$이다. $ax \equiv b \pmod n$이면 $ax - b = n c$인 정수 $c$가 있고, $d(a'x - b') = ax - b = d(n' c)$이다. $d \ne 0$이므로 소거 법칙의 2에 의해 $a'x - b' = n' c$, 곧 $a'x \equiv b' \pmod{n'}$이다. 거꾸로 $a'x - b' = n' c$인 정수 $c$가 있으면 $ax - b = d(n' c) = (dn')c = nc$이므로 $ax \equiv b \pmod n$이다.

**(3)** $d \mid b$이므로 일차 합동식이 풀릴 조건의 2에 의해 $ax_0 \equiv b \pmod n$인 정수 $x_0$이 있다. 그런 $x_0$을 하나 잡는다. (2)에 의해 $a'x_0 \equiv b' \pmod{n'}$이다.

정수 $x$가 $ax \equiv b \pmod n$을 만족한다고 하자. (2)에 의해 $a'x \equiv b' \pmod{n'}$이고, 합동의 대칭성과 추이성에 의해 $x a' \equiv x_0 a' \pmod{n'}$이다. $\gcd(a', n') = 1$이므로 [[congruence-cancellation|합동식의 소거 법칙]]을 법 $n'$에 쓰면 $x \equiv x_0 \pmod{n'}$이다.

거꾸로 $x \equiv x_0 \pmod{n'}$이라 하자. 반사성으로 $a' \equiv a' \pmod{n'}$이므로 [[congruence-arithmetic|합동의 계산]]의 (2)에 의해 $a'x \equiv a'x_0 \pmod{n'}$이고, 추이성에 의해 $a'x \equiv b' \pmod{n'}$이다. (2)에 의해 $ax \equiv b \pmod n$이다.

**(4)** [[residues-modulo-n|법 n에 대한 나머지]]의 1을 법 $n'$에 쓰면 $x_0 \equiv r \pmod{n'}$이고 $0 \le r \le n' - 1$이다.

*$f$의 값이 $S$에 들어간다.* $j \in \{1, \dots, d\}$라 하고 $y = r + (j - 1)n'$으로 두면 $y$는 정수이다. $1 \le j$이므로 (Z7)에 의해 $0 \le j - 1$이고, (Z3)에 의해 $0 = 0 \cdot n' \le (j - 1)n'$이다. $0 \le r$과 (Z7), (Z6)에 의해 $0 \le r \le r + (j - 1)n' = y$이다. 또 $j \le d$이므로 (Z7)과 (Z3)에 의해 $(j - 1)n' \le (d - 1)n'$이고, $r \le n' - 1$과 (Z7), (Z6)에 의해
$$
\begin{aligned}
y &\le (n' - 1) + (d - 1)n' \\
&= dn' - 1 = n - 1
\end{aligned}
$$
이다. $y - r = (j - 1)n'$이므로 $y \equiv r \pmod{n'}$이고, $r \equiv x_0$(대칭성)과 추이성에 의해 $y \equiv x_0 \pmod{n'}$이다. (3)에 의해 $ay \equiv b \pmod n$이다. 따라서 $y \in S$이고, 각 $j$에 $S$의 원소 하나가 정해지므로 $f$는 [[function|함수]]이다.

*단사.* $f(j) = f(j')$이면 양변에서 $r$을 빼어((Z7)) $n'(j - 1) = n'(j' - 1)$이고, $n' \ne 0$이므로 소거 법칙의 2에 의해 $j - 1 = j' - 1$, 곧 $j = j'$이다.

*전사.* $x \in S$라 하자. (3)에 의해 $x \equiv x_0 \pmod{n'}$이고, 추이성에 의해 $x \equiv r \pmod{n'}$이므로 $x - r = qn'$인 정수 $q$가 있다. $q < 0$이라 하자. (Z1)에 의해 $q + 1 \le 0$, 곧 $q \le -1$이고, (Z3)에 의해 $qn' \le -n'$이다. $r \le n' - 1$이므로 (Z7)과 (Z6)에 의해 $x = r + qn' \le (n' - 1) - n' = -1$이고, (L3)과 (Z6)에 의해 $x < 0$이다. 이것은 $0 \le x$와 함께 성립하지 않으므로((L1)) $q < 0$이 아니고, (Z5)에 의해 $0 \le q$이다. $d - 1 < q$라 하자. (Z1)에 의해 $d \le q$이고, (Z3)에 의해 $n = dn' \le qn'$이다. $0 \le r$이므로 (Z7)과 (Z6)에 의해 $n \le r + qn' = x$이고, (L3)과 (Z6)에 의해 $n - 1 < x$이다. 이것은 $x \le n - 1$과 함께 성립하지 않으므로((L1)) (Z5)에 의해 $q \le d - 1$이다. 따라서 $j = q + 1$은 $1 \le j \le d$를 만족하고((Z7)) $f(j) = r + qn' = x$이다.

$f$는 단사이고 전사이므로 [[injective-surjective-bijective|전단사]]이다. [[finite-set|유한집합]]의 정의에 의해 $S$는 원소를 $d$개 갖는 유한집합이고, [[number-of-elements-is-unique|원소의 개수의 유일성]]에 의해 $|S| = d$이다.

**(5)** $d = 1$이고 $b = 1 \cdot b$이므로 $d \mid b$이다. (3)에 의해 해 $x_0$이 있다. $n = d \cdot n' = 1 \cdot n' = n'$이므로 (3)에 의해 두 해 $x$, $x'$은 $x \equiv x_0 \pmod n$, $x' \equiv x_0 \pmod n$을 만족하고, 대칭성과 추이성에 의해 $x \equiv x' \pmod n$이다. (4)에 의해 $|S| = d = 1$이다.
:::

## 예시와 반례

:::example[12x ≡ 18 (mod 30)]
$6 \mid 12$, $6 \mid 30$이고, $12$와 $30$의 공약수 $c$는 $30 - 2 \cdot 12 = 6$을 나누므로 양수이면 [[prime-number|소수]]의 진술에 의해 $c \le 6$이고, $0$ 이하이면 이미 $c \le 6$입니다. 그래서 $d = \gcd(12, 30) = 6$이고, $n' = 5$, $a' = 2$입니다. $18 = 6 \cdot 3$이므로 $d \mid b$이고 $b' = 3$입니다.

(2)에 의해 풀 것은 $2x \equiv 3 \pmod 5$입니다. $2 \cdot 4 - 3 = 5$이므로 $x_0 = 4$가 해이고, $4$를 $5$로 나눈 나머지는 $r = 4$입니다. (4)에 의해 $0$ 이상 $29$ 이하의 해는 $4, 9, 14, 19, 24, 29$의 여섯 개입니다. 하나를 직접 확인하면 $12 \cdot 29 - 18 = 348 - 18 = 330 = 30 \cdot 11$입니다.
:::

:::example[a = 0인 경우]
$a = 0$이면 [[greatest-common-divisor|최대공약수]]의 (iv)에 의해 $d = \gcd(0, n) = n$이고, $n = n \cdot 1$, $0 = n \cdot 0$이므로 $n' = 1$, $a' = 0$입니다. $n \mid b$이면 (2)의 합동식은 $0 \cdot x \equiv b' \pmod 1$이고, 법 $1$에서는 $1$이 모든 정수를 나누므로 모든 정수가 해입니다. (4)는 $S$가 $r + (j - 1) \cdot 1$($r = 0$, $1 \le j \le n$), 곧 $0, 1, \dots, n - 1$의 $n = d$개라고 말합니다. $n \nmid b$이면 (1)에 의해 해가 없습니다.
:::

:::counterexample[법 6에서 4를 지운 합동식]
$4x \equiv 4 \pmod 6$에서 양변의 $4$를 지워 $x \equiv 1 \pmod 6$이라고 하면 해 하나를 잃습니다. $4 \cdot 4 - 4 = 12 = 6 \cdot 2$이므로 $x = 4$도 해인데, $4 - 1 = 3$은 $6$으로 나누어떨어지지 않습니다. $\gcd(4, 6) = 2 \ne 1$이어서 [[congruence-cancellation|합동식의 소거 법칙]]을 법 $6$에 쓸 수 없기 때문입니다.

이 항목대로 하면 $d = 2$, $n' = 3$, $a' = 2$, $b' = 2$이고, (2)의 $2x \equiv 2 \pmod 3$은 $\gcd(2, 3) = 1$이므로 소거되어 $x \equiv 1 \pmod 3$이 됩니다. (4)에 의해 $0$ 이상 $5$ 이하의 해는 $1$과 $4$의 $d = 2$개입니다. 법도 함께 $d$로 나누어야 합니다.
:::

## 확인 질문

:::check[$9x \equiv 6 \pmod{21}$의 해는 $0$ 이상 $20$ 이하에 몇 개 있고, 무엇인가?]
셋이고, $3$, $10$, $17$입니다. $9$와 $21$의 공약수는 $21 - 2 \cdot 9 = 3$을 나누므로 $3$ 이하이고, $3 \mid 9$, $3 \mid 21$이므로 $d = 3$입니다. $n' = 7$, $a' = 3$이고 $6 = 3 \cdot 2$이므로 $b' = 2$입니다. (2)의 $3x \equiv 2 \pmod 7$은 $3 \cdot 3 - 2 = 7$이므로 $x_0 = 3$을 해로 갖고, $r = 3$입니다. (4)에 의해 해는 $3$, $3 + 7 = 10$, $3 + 14 = 17$입니다. 확인하면 $9 \cdot 17 - 6 = 147 = 21 \cdot 7$입니다.
:::

:::check[$n = 1$이면 (4)는 무엇을 말하는가?]
$1$과 $a$의 공약수는 $1$을 나누므로 $1$ 이하이고 $1 \mid a$이므로 $d = \gcd(a, 1) = 1$이고, $d \mid b$입니다. [[well-ordering-principle|정렬 원리]]의 (L2)에 의해 $0 \le x \le 0$인 정수는 $0$뿐이므로 $S \subseteq \{0\}$인데, $a \cdot 0 - b = -b = 1 \cdot (-b)$이므로 $a \cdot 0 \equiv b \pmod 1$이어서 $S = \{0\}$입니다. (4)의 $|S| = d = 1$과 맞습니다.
:::
