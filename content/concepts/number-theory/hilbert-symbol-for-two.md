---
title: 소수 2 의 힐베르트 기호
title_en: Hilbert Symbol for the Prime Two
aliases: [2진수체의 힐베르트 기호 공식, "p = 2 일 때 (a, b)_p 의 계산", 2진수 힐베르트 기호의 표, 2-adic Hilbert symbol, table of 2-adic Hilbert symbols]
kind: theorem
field: number-theory
msc: ["11E08", "11S99"]
level: undergrad
summary: 2진수체의 힐베르트 기호를 2 의 지수의 짝홀과 가역원의 법 4, 법 8 의 나머지로 계산하는 공식을 증명한다. 두 가역원의 기호가 −1 인 것은 둘 다 법 4 로 3 일 때이고, 2 와 가역원의 기호가 1 인 것은 그 가역원이 법 8 로 1 이나 7 일 때이다. 0 이 아닌 2진수의 여덟 종류에 대한 값을 표로 적는다.
requires: [congruence-modulo-n, field, group-homomorphism, power-in-a-group, p-adic-numbers, p-adic-integers, squares-in-2-adic-numbers, hilbert-symbol]
proof: full
sources:
  - ref: hasse-principle-blueprint
    loc: "Local Properties, 두 Definition, blueprint/src/hilbert_symbol.tex:127–140; p = 2 의 Theorem 과 그 증명, 205–274"
    checked: original
    note: "출처는 (u − 1)/2 와 (u² − 1)/8 의 법 2 의 나머지 ε(u), ω(u) 를 지수에 얹은 한 식으로 진술한다. λ_4(u) 와 λ_8(u) 는 −1 의 ε(u) 제곱과 ω(u) 제곱이고 (4)는 같은 공식이다. (2)와 (3)의 증명은 출처와 같은 길이고, v ≡ 7 (mod 8) 일 때의 해는 헨젤 보조정리 대신 2 + v 가 제곱이라는 것으로 얻는다. 한 수의 지수만 홀수인 경우에 출처는 두 인수가 모두 −1 이면 u, v 의 종류를 둘로 나누어 해 (1, 1, 1) 을 들고, 이 항목은 2u + v ≡ 1 (mod 8) 하나로 두 경우를 함께 처리한다. 예시 '두 인수가 모두 −1 인 경우' 의 두 식은 그 두 경우와 같은 종류의 식이다. 두 지수가 모두 홀수인 경우에 출처가 지수의 등식을 계산으로 확인하는 곳을 이 항목은 힐베르트 기호의 (5)로 줄인다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.2 Legendre and Hilbert symbols, Remark 15, p.10"
    checked: original
    note: "출처는 (a, b)₂ 의 계산 규칙이 홀수인 소수의 것보다 조금 더 복잡하다고만 하고 공식을 적지 않는다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "hilbertSym_padic_two_units, HasseMinkowski/HilbertSymbol/Two.lean:432; hilbertSym_padic_two_two_unit, 같은 파일:641; hilbertSym_padic_two_eq, 같은 파일:1452; hilbertSym_five_three, 같은 파일:360–365; hilbertSym_six_three, 같은 파일:839–841; hilbertSym_fourteen_three, 같은 파일:862–867"
    checked: original
    note: "차례로 (2), (3), (4)의 형식 증명이다. 출처는 가역원을 법 8 의 나머지 넷으로 나누어, 값이 1 인 칸은 해를 하나씩 들고 −1 인 칸은 법 4 나 8 로 줄여 보인다. 예시 '두 가역원의 기호' 의 (3, 5)₂ 는 hilbertSym_five_three 와 같은 기호이고 √17 을 쓰는 같은 해이다. 예시 '두 인수가 모두 −1 인 경우' 의 (6, 3)₂ 와 (14, 3)₂ 도 hilbertSym_six_three, hilbertSym_fourteen_three 의 것과 기호와 해가 같다."
  - ref: liu-mcosker-legendre
    loc: "2 Hasse invariant and Jacobi symbol, Lemma 2.3, p.4"
    checked: original
    note: "(2)와 (3)을 홀수인 정수 m, n 에 대하여 증명 없이 적는다. 출처도 두 값을 −1 의 거듭제곱과 법 4, 법 8 의 조건으로 함께 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$2$진수체 $\mathbb{Q}_2$, $2$진수에서 $2$의 지수, 유리수를 $\mathbb{Q}_2$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\widehat{\mathbb{Z}}_2$와 가역원의 군 $\widehat{\mathbb{Z}}_2^{\times}$, 합동은 [[p-adic-integers|p진 정수환]]의 것이다. $(a, b)_2$는 [[hilbert-symbol|힐베르트 기호]]이다.

**두 부호.** $u \in \widehat{\mathbb{Z}}_2^{\times}$은 법 $8$로 $1$, $3$, $5$, $7$ 가운데 정확히 하나와 합동이다. 다음과 같이 정한다.

- $u \equiv 1 \pmod 4$이면 $\lambda_4(u) = 1$, $u \equiv 3 \pmod 4$이면 $\lambda_4(u) = -1$이다.
- $u \equiv 1$이거나 $u \equiv 7 \pmod 8$이면 $\lambda_8(u) = 1$, $u \equiv 3$이거나 $u \equiv 5 \pmod 8$이면 $\lambda_8(u) = -1$이다.

$k$, $l$은 정수이고(음수이거나 $0$이어도 된다) $u, v \in \widehat{\mathbb{Z}}_2^{\times}$이라 하자. $1$과 $-1$의 정수 제곱은 군 $\{1, -1\}$에서의 [[power-in-a-group|거듭제곱]]이고, 지수의 짝홀에만 달려 있다. 다음이 성립한다.

1. (두 부호의 성질)
   - (i) $\lambda_4(uv) = \lambda_4(u)\lambda_4(v)$이고 $\lambda_8(uv) = \lambda_8(u)\lambda_8(v)$이다.
   - (ii) $\lambda_4(-1) = -1$, $\lambda_8(-1) = 1$이고 $\lambda_4(5) = 1$, $\lambda_8(5) = -1$이다.
   - (iii) $\lambda_4(u) = \lambda_8(u) = 1$인 것은 정확히 $u$가 $\mathbb{Q}_2$의 제곱일 때이다.
2. (두 가역원) $(u, v)_2 = -1$인 것은 정확히 $\lambda_4(u) = \lambda_4(v) = -1$, 곧 $u \equiv v \equiv 3 \pmod 4$일 때이다.
3. ($2$와 가역원) $(2, v)_2 = \lambda_8(v)$이다. 또 $(2, 2)_2 = 1$이다.
4. (공식)
   $$
   \begin{aligned}
   &(2^k u,\ 2^l v)_2 \\
   &\quad = (u, v)_2\,\lambda_8(u)^{l}\,\lambda_8(v)^{k}
   \end{aligned}
   $$
   이다. 여기서 $(u, v)_2$는 (2)로 정해진다.
5. (여덟 종류의 표) $0$이 아닌 $2$진수는 [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (5)에 의해 $1$, $-1$, $5$, $-5$, $2$, $-2$, $10$, $-10$ 가운데 정확히 하나에 $0$이 아닌 제곱을 곱한 것이다. 이 여덟 수 사이의 힐베르트 기호의 부호는 다음 표와 같다. $+$는 $1$, $-$는 $-1$이다.
   $$
   \scriptsize
   \begin{array}{r|cccccccc}
   & 1 & -1 & 5 & -5 & 2 & -2 & 10 & -10 \\ \hline
   1 & + & + & + & + & + & + & + & + \\
   -1 & + & - & + & - & + & - & + & - \\
   5 & + & + & + & + & - & - & - & - \\
   -5 & + & - & + & - & - & + & - & + \\
   2 & + & + & - & - & + & + & - & - \\
   -2 & + & - & - & + & + & - & - & + \\
   10 & + & + & - & - & - & - & + & + \\
   -10 & + & - & - & + & - & + & + & -
   \end{array}
   $$

$\mathbb{Q}_2$의 $0$이 아닌 원소는 $2^k u$ 꼴로 하나로 적히므로([[p-adic-integers|p진 정수환]]의 (2)의 (ii)), (4)는 모든 $a, b \in \mathbb{Q}_2^{\times}$의 힐베르트 기호를 정한다.
:::

:::english
The field $\mathbb{Q}_2$, the exponent of $2$ in a $2$-adic number, and the convention for reading rational numbers in $\mathbb{Q}_2$ are those of the entry on $p$-adic numbers; $\widehat{\mathbb{Z}}_2$, its group of units $\widehat{\mathbb{Z}}_2^{\times}$ and congruences are those of the entry on $p$-adic integers. The symbol $(a, b)_2$ is the Hilbert symbol.

**Two signs.** Every $u \in \widehat{\mathbb{Z}}_2^{\times}$ is congruent modulo $8$ to exactly one of $1$, $3$, $5$, $7$. Put $\lambda_4(u) = 1$ if $u \equiv 1 \pmod 4$ and $\lambda_4(u) = -1$ if $u \equiv 3 \pmod 4$. Put $\lambda_8(u) = 1$ if $u \equiv 1$ or $u \equiv 7 \pmod 8$, and $\lambda_8(u) = -1$ if $u \equiv 3$ or $u \equiv 5 \pmod 8$.

Let $k$ and $l$ be integers, possibly negative or zero, and let $u, v \in \widehat{\mathbb{Z}}_2^{\times}$. Powers of $1$ and $-1$ are taken in the group $\{1, -1\}$ and depend only on the parity of the exponent. The following hold.

1. (Properties of the two signs)
   - (i) $\lambda_4(uv) = \lambda_4(u)\lambda_4(v)$ and $\lambda_8(uv) = \lambda_8(u)\lambda_8(v)$.
   - (ii) $\lambda_4(-1) = -1$, $\lambda_8(-1) = 1$, $\lambda_4(5) = 1$, $\lambda_8(5) = -1$.
   - (iii) $\lambda_4(u) = \lambda_8(u) = 1$ exactly when $u$ is a square in $\mathbb{Q}_2$.
2. (Two units) $(u, v)_2 = -1$ exactly when $\lambda_4(u) = \lambda_4(v) = -1$, that is, $u \equiv v \equiv 3 \pmod 4$.
3. (Two and a unit) $(2, v)_2 = \lambda_8(v)$. Also $(2, 2)_2 = 1$.
4. (Formula) $(2^k u, 2^l v)_2 = (u, v)_2\,\lambda_8(u)^l\,\lambda_8(v)^k$, where $(u, v)_2$ is given by (2).
5. (Table of the eight types) Every nonzero $2$-adic number is a nonzero square times exactly one of $1$, $-1$, $5$, $-5$, $2$, $-2$, $10$, $-10$. The signs of the Hilbert symbols among these eight numbers are those in the table of the Korean statement, where $+$ stands for $1$ and $-$ for $-1$.

Every nonzero element of $\mathbb{Q}_2$ is written in the form $2^k u$ in exactly one way, so (4) determines the Hilbert symbol of all $a, b \in \mathbb{Q}_2^{\times}$.
:::

## 직관

$p$가 홀수일 때 가역원에서 볼 것은 "법 $p$로 제곱인가" 하나였습니다. $2$진수에서는 제곱인지가 법 $8$의 나머지로 정해지므로, 가역원 하나에서 읽을 부호가 둘입니다. 법 $4$의 나머지가 $1$인지를 적은 것이 $\lambda_4$이고, 법 $8$의 나머지가 $1$이나 $-1$인지를 적은 것이 $\lambda_8$입니다.

두 부호는 서로 다른 짝을 맡습니다. 가역원끼리 만나면 $\lambda_4$만 일합니다. $u$와 $v$가 둘 다 법 $4$로 $-1$이면 $ux^2 + vy^2 = z^2$은 법 $4$에서 $x^2 + y^2 + z^2 \equiv 0$이 되는데, 제곱은 법 $4$로 $0$이나 $1$이므로 모두 짝수일 수밖에 없습니다. 가역원이 $2$를 만나면 $\lambda_8$이 일합니다.

(4)는 이 셈을 합친 것입니다. 홀수인 소수의 공식과 비교하면, 가역원끼리의 기호 $(u, v)_2$가 늘 $1$이 아니어서 식에 남아 있다는 점이 다릅니다. 이 공식의 증명에서 새로 볼 것은 $(u, v)_2$와 $(2, v)_2$가 둘 다 $-1$일 때 하나뿐입니다. 하나라도 $1$이면 [[hilbert-symbol|힐베르트 기호]]의 (4)로 그 인수를 지울 수 있기 때문입니다.

표는 가운데에서 네 칸씩 나누어 보면 읽기 쉽습니다. 왼쪽 위 네 줄 네 칸은 가역원끼리의 값이고, $+$가 아닌 것은 $-1$과 $-5$가 만나는 네 칸뿐입니다.

## 증명

:::idea
(2)와 (3)은 값이 $1$일 때에는 법 $8$로 $1$인 수가 제곱이라는 것으로 해를 만들고, 값이 $-1$일 때에는 $2$진 정수로 맞춘 해를 법 $4$나 법 $8$로 줄여 모순을 얻는다. (4)는 지수를 $0$이나 $1$로 줄인 뒤 $(2u, v)_2 = (u, v)_2 (2, v)_2$를 보이고, 두 지수가 모두 $1$인 경우는 $(a, b)_2 = (a, -ab)_2$로 옮긴다.
:::

:::hint
$u \equiv 5 \pmod 8$이고 $v$가 가역원이면 $u + 4v \equiv 1 \pmod 8$입니다.
:::

:::hint
$(2, v)_2 = -1$이고 $(u, v)_2 = -1$이면 $v \equiv 3 \pmod 8$이고 $u \equiv 3 \pmod 4$입니다. 이때 $2u + v$를 법 $8$로 계산해 보세요.
:::

:::proof
"기호의 ($n$)"은 [[hilbert-symbol|힐베르트 기호]]의 번호이고 "정수환의 ($n$)"은 [[p-adic-integers|p진 정수환]]의 번호이다. 합동의 계산은 정수환의 (4)의 (ii)이고, 정수끼리의 합동은 (4)의 (i)에 의해 보통의 합동이다.

**준비.** 정수환의 (5)의 (i)에 의해 $\widehat{\mathbb{Z}}_2$의 원소는 법 $8$로 $0, 1, \dots, 7$ 가운데 정확히 하나와 합동이고, 가역원인 것은 (2)의 (i)에 의해 정확히 그 수가 홀수일 때이다. 정수 $n$이 짝수이면 $n^2 \equiv 0$이거나 $n^2 \equiv 4 \pmod 8$이고, 홀수이면 $n^2 \equiv 1 \pmod 8$이다. 따라서 $t \in \widehat{\mathbb{Z}}_2$에 대하여 다음이 성립한다.

- (가) $t$가 가역원이면 $t^2 \equiv 1 \pmod 8$이다.
- (나) $t$가 가역원이 아니면 $t^2 \equiv 0 \pmod 4$이고 $2t^2 \equiv 0 \pmod 8$이다.

또 $0$이 아닌 해에 $2$의 거듭제곱을 곱할 수 있다. $a, b \in \mathbb{Q}_2^{\times}$이고 $(a, b)_2 = 1$이면 $aX^2 + bY^2 = Z^2$의 $(0, 0, 0)$이 아닌 해가 있고, $0$이 아닌 $X$, $Y$, $Z$에서 $2$의 지수 가운데 가장 작은 것을 $m$이라 하여 세 수에 $2^{-m}$을 곱하면, 세 수가 모두 $\widehat{\mathbb{Z}}_2$에 들고 적어도 하나가 가역원인 해를 얻는다(정수환의 (2)의 (i), (ii)). 이런 해를 이 증명에서 "맞춘 해"라 하자.

**(1)의 증명.** (i) $u \equiv u'$, $v \equiv v' \pmod 8$이면 $uv \equiv u'v' \pmod 8$이므로 나머지만 보면 된다. 법 $4$에서 $1 \cdot 1 \equiv 3 \cdot 3 \equiv 1$이고 $1 \cdot 3 \equiv 3$이므로 $\lambda_4$는 곱셈적이다. 법 $8$에서 $\lambda_8$의 값이 $1$인 나머지는 $1$, $-1$이고 값이 $-1$인 나머지는 $3$, $-3$이다. $1$, $-1$끼리의 곱은 $1$이나 $-1$이고, $1$이나 $-1$에 $3$이나 $-3$을 곱하면 $3$이나 $-3$이며, $3$, $-3$끼리의 곱은 $9 \equiv 1$이나 $-9 \equiv -1$이므로 $\lambda_8$도 곱셈적이다. (ii) $-1 \equiv 3 \pmod 4$, $-1 \equiv 7 \pmod 8$이고 $5 \equiv 1 \pmod 4$이다. (iii) 두 부호가 모두 $1$인 나머지는 법 $8$로 $1$뿐이다. [[squares-in-2-adic-numbers|2진수의 제곱수]]의 (1)의 (i)에 의해 이것은 가역원 $u$가 제곱이라는 것과 같은 말이다.

**(2)의 증명.** $\lambda_4(u) = 1$이라 하자. $u \equiv 1 \pmod 8$이면 $u$는 제곱이므로 기호의 (2)의 (i)에 의해 $(u, v)_2 = 1$이다. $u \equiv 5 \pmod 8$이면, $v$가 법 $8$로 홀수와 합동이므로 $4v \equiv 4 \pmod 8$이고 $u + 4v \equiv 1 \pmod 8$이다. 따라서 $u + 4v = w^2$인 $w \in \mathbb{Q}_2$가 있고, $u \cdot 1^2 + v \cdot 2^2 = w^2$이므로 $(u, v)_2 = 1$이다. $\lambda_4(v) = 1$인 경우는 기호의 (1)의 대칭에 의해 같다.

$\lambda_4(u) = \lambda_4(v) = -1$이라 하고 $(u, v)_2 = 1$이라 가정하자. $uX^2 + vY^2 = Z^2$의 맞춘 해를 잡는다. $u \equiv v \equiv -1 \pmod 4$이므로 $X^2 + Y^2 + Z^2 \equiv 0 \pmod 4$이다. (가)와 (나)에 의해 왼쪽은 법 $4$로 $X$, $Y$, $Z$ 가운데 가역원의 개수와 합동이고, 그 개수는 $1$, $2$, $3$ 가운데 하나이다. 이것은 모순이다. 따라서 $(u, v)_2 = -1$이다.

**(3)의 증명.** $v \equiv 1 \pmod 8$이면 $v$는 제곱이므로 $(2, v)_2 = 1$이다. $v \equiv 7 \pmod 8$이면 $2 + v \equiv 1 \pmod 8$은 제곱이므로 $2 \cdot 1^2 + v \cdot 1^2 = w^2$인 $w \in \mathbb{Q}_2$가 있고 $(2, v)_2 = 1$이다.

거꾸로 $(2, v)_2 = 1$이라 하고 $2X^2 + vY^2 = Z^2$의 맞춘 해를 잡자. $Y$가 가역원이 아니면 $Z^2 = 2X^2 + vY^2 \in 2\widehat{\mathbb{Z}}_2$이므로 $Z$도 가역원이 아니다. 그러면 $2X^2 = Z^2 - vY^2 \in 4\widehat{\mathbb{Z}}_2$이므로 $X^2 \in 2\widehat{\mathbb{Z}}_2$이고 $X$도 가역원이 아니다. 이것은 맞춘 해라는 것과 어긋나므로 $Y$는 가역원이다. $Z$가 가역원이 아니면 $vY^2 = Z^2 - 2X^2 \in 2\widehat{\mathbb{Z}}_2$가 되어 $vY^2$이 가역원이라는 것과 어긋나므로 $Z$도 가역원이다. (가)에 의해 $1 \equiv 2X^2 + v \pmod 8$이고, (가)와 (나)에 의해 $2X^2 \equiv 0$이거나 $2X^2 \equiv 2 \pmod 8$이다. 따라서 $v \equiv 1$이거나 $v \equiv -1 \equiv 7 \pmod 8$이고 $\lambda_8(v) = 1$이다.

$(2, v)_2$와 $\lambda_8(v)$는 $1$이나 $-1$이고 하나가 $1$인 것과 다른 하나가 $1$인 것이 같은 말이므로 둘은 같다. 끝으로 $2 \cdot 1^2 + 2 \cdot 1^2 = 2^2$이므로 $(2, 2)_2 = 1$이다.

**(4)의 증명.** $k$를 짝수만큼 바꾸면 $2^k u$에는 $0$이 아닌 제곱이 곱해지므로 기호의 (1)에 의해 왼쪽이 바뀌지 않고, 오른쪽도 $k$의 짝홀에만 달려 있다. $l$도 마찬가지이므로 $k, l \in \{0, 1\}$인 경우만 보이면 된다. $k = l = 0$이면 양쪽이 같은 식이다.

*$k = 1$, $l = 0$.* (3)에 의해 $(2u, v)_2 = (u, v)_2(2, v)_2$를 보이면 된다. $(2, v)_2 = 1$이면 기호의 (1)과 (4)에 의해 $(2u, v)_2 = (v, 2u)_2 = (v, u)_2 = (u, v)_2$이다. $(u, v)_2 = 1$이면 같은 방법으로 $(2u, v)_2 = (v, u \cdot 2)_2 = (v, 2)_2 = (2, v)_2$이다. 남은 것은 $(2, v)_2 = (u, v)_2 = -1$인 경우이고, 이때 $(2u, v)_2 = 1$을 보여야 한다. (3)에 의해 $v$는 법 $8$로 $3$이나 $5$와 합동이고 (2)에 의해 $u \equiv v \equiv 3 \pmod 4$이므로 $v \equiv 3 \pmod 8$이다. $u \equiv 3 \pmod 4$이면 $u - 3 \in 4\widehat{\mathbb{Z}}_2$이므로 $2u \equiv 6 \pmod 8$이다. 따라서 $2u + v \equiv 9 \equiv 1 \pmod 8$은 제곱이고, $2u \cdot 1^2 + v \cdot 1^2 = w^2$인 $w \in \mathbb{Q}_2$가 있으므로 $(2u, v)_2 = 1$이다.

*$k = 0$, $l = 1$.* 기호의 (1)과 앞의 경우에 의해
$$
\begin{aligned}
(u, 2v)_2 &= (2v, u)_2 \\
&= (v, u)_2\,\lambda_8(u) \\
&= (u, v)_2\,\lambda_8(u)
\end{aligned}
$$
이다.

*$k = l = 1$.* 기호의 (5)와 (1)에 의해 $(2u, 2v)_2 = (2u, -4uv)_2 = (2u, -uv)_2$이다. $-uv$는 가역원이므로 $k = 1$, $l = 0$인 경우와 기호의 (5), 그리고 (1)에 의해
$$
\begin{aligned}
&(2u, -uv)_2 \\
&\quad = (u, -uv)_2\,\lambda_8(-uv) \\
&\quad = (u, v)_2\,\lambda_8(u)\,\lambda_8(v)
\end{aligned}
$$
이다. 이것이 $k = l = 1$일 때의 오른쪽이다.

**(5)의 증명.** 여덟 수를 $2^k u$로 적으면 앞의 넷은 $k = 0$이고 $u = 1, -1, 5, -5$, 뒤의 넷은 $k = 1$이고 $u = 1, -1, 5, -5$이다. (1)에 의해 $\lambda_4(u)$는 차례로 $1, -1, 1, -1$이고 $\lambda_8(u)$는 차례로 $1, 1, -1, -1$이다. (2)와 (4)에 이 값을 넣는다.

왼쪽 위의 네 줄 네 칸($k = l = 0$)에서는 $\lambda_4$가 둘 다 $-1$인 칸, 곧 $-1$과 $-5$가 서로 또는 스스로와 만나는 네 칸만 $-$이다. 오른쪽 위($k = 0$, $l = 1$)의 부호는 왼쪽 위의 같은 자리의 부호에 줄의 $\lambda_8(u)$를 곱한 것이다. 그래서 $1$과 $-1$의 줄에서는 왼쪽 네 칸이 그대로 되풀이되고, $5$와 $-5$의 줄에서는 부호가 모두 바뀐다. 왼쪽 아래는 대칭으로 정해진다. 오른쪽 아래($k = l = 1$)의 부호는 왼쪽 위의 같은 자리의 부호에 줄과 칸의 $\lambda_8$을 둘 다 곱한 것이므로, $2$, $-2$의 줄이 $10$, $-10$의 칸과 만나는 네 칸과 $10$, $-10$의 줄이 $2$, $-2$의 칸과 만나는 네 칸에서 부호가 바뀌고 나머지 여덟 칸에서는 바뀌지 않는다.
:::

## 예시와 반례

:::example[두 가역원의 기호]
$(3, 5)_2 = 1$입니다. $5 \equiv 1 \pmod 4$이기 때문입니다. 증명의 방법으로 해를 만들면 $5 + 4 \cdot 3 = 17 \equiv 1 \pmod 8$이고, $17$의 제곱근 $w \in \mathbb{Q}_2$에 대하여 $3 \cdot 2^2 + 5 \cdot 1^2 = w^2$입니다. 한편 $3$과 $7$은 둘 다 법 $4$로 $3$과 합동이므로 $(3, 7)_2 = -1$입니다.
:::

:::example[두 인수가 모두 −1 인 경우]
$(6, 3)_2$에서 $6 = 2 \cdot 3$이므로 $k = 1$, $l = 0$, $u = v = 3$입니다. $(3, 3)_2 = -1$이고 $\lambda_8(3) = -1$이므로 (4)에 의해 값은 $(-1)(-1) = 1$입니다. 실제로 $6 \cdot 1^2 + 3 \cdot 1^2 = 3^2$입니다. $(14, 3)_2$도 $k = 1$, $u = 7$, $v = 3$이어서 두 인수가 모두 $-1$이고 값은 $1$입니다. $14 + 3 = 17$은 $\mathbb{Q}_2$의 제곱입니다.
:::

:::example[지수가 음수인 경우]
$\dfrac{3}{8} = 2^{-3} \cdot 3$이고 $\dfrac{5}{2} = 2^{-1} \cdot 5$이므로 $k = -3$, $l = -1$, $u = 3$, $v = 5$입니다. $(3, 5)_2 = 1$, $\lambda_8(3)^{-1} = -1$, $\lambda_8(5)^{-3} = -1$이므로 (4)에 의해
$$
\Bigl(\frac{3}{8}, \frac{5}{2}\Bigr)_2 = 1 \cdot (-1) \cdot (-1) = 1
$$
입니다. 두 수에 $4^2$과 $2^2$을 곱한 $6$과 $10$의 기호와 같은 값이고, $6 + 10 = 4^2$입니다.
:::

:::counterexample[법 4 로 합동이지만 2 와의 기호가 다른 3 과 7]
(3)의 법 $8$을 법 $4$로 바꿀 수 없습니다. $3 \equiv 7 \pmod 4$이지만 $(2, 3)_2 = -1$이고 $(2, 7)_2 = 1$입니다. $2 \cdot 1^2 + 7 \cdot 1^2 = 3^2$이 뒤의 것의 해입니다.
:::

## 확인 질문

:::check[$x^2 + y^2 = 3z^2$은 $\mathbb{Q}_2$에서 풀리는가?]
$x^2 = 3z^2 - y^2$으로 옮기면 $(3, -1)_2 = 1$인지를 묻는 것입니다. $3$과 $-1$이 둘 다 법 $4$로 $3$과 합동이므로 (2)에 의해 $(3, -1)_2 = -1$이고, 풀리지 않습니다.
:::

:::check[$(12, -20)_2$는 얼마인가?]
$12 = 2^2 \cdot 3$이고 $-20 = 2^2 \cdot (-5)$이므로 $(12, -20)_2 = (3, -5)_2$입니다. $-5 \equiv 3 \pmod 4$이므로 두 가역원이 모두 법 $4$로 $3$과 합동이고 값은 $-1$입니다. 표에서 찾을 때는 $3 \equiv -5 \pmod 8$이므로 $-5$의 줄과 $-5$의 칸을 봅니다.
:::
