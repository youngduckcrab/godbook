---
title: 환의 제2 동형 정리
title_en: Second Isomorphism Theorem for Rings
aliases: [환의 다이아몬드 동형 정리, second isomorphism theorem for rings, S/(S ∩ I) ≅ (S + I)/I]
kind: theorem
field: ring-theory
msc: ["16"]
level: undergrad
summary: S가 환 R의 부분환이고 I가 R의 아이디얼이면 S + I는 부분환이고 I는 그 아이디얼이며, S ∩ I는 S의 아이디얼이다. s + (S ∩ I)를 s + I로 보내는 함수는 환 동형사상이므로 S/(S ∩ I) ≅ (S + I)/I이다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, adding-or-removing-an-element, binary-operation, left-coset, integer-cancellation, euclids-lemma, prime-number, division-theorem, integers-modulo-n, ring, ring-examples, subring, ring-homomorphism, ideal, quotient-ring, first-isomorphism-theorem-for-rings, polynomial-ring, evaluation-homomorphism, factor-theorem-for-polynomials]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "16.3절 Ring Homomorphisms and Ideals, Theorem 16.32 p.198; 16.7절 연습문제 20 p.206; 11.2절 The Isomorphism Theorems, Theorem 11.12 과 그 증명 p.136–137; 17.5절 연습문제 28 p.222"
    checked: original
    note: "출처 Theorem 16.32(p.198)는 'I 가 환 R 의 부분환이고 J 가 R 의 아이디얼이면 I ∩ J 는 I 의 아이디얼이고 I/I ∩ J ≅ (I + J)/J' 이다. 출처는 부분환을 I, 아이디얼을 J 로 쓰고 이 항목은 S, I 로 쓴다. 출처는 증명을 연습문제 16.20(p.206)으로 두며, 연습문제에서는 오른쪽을 괄호 없이 'I + J/J' 로 적는다. 출처의 진술은 I + J 가 부분환이라는 것과 J 가 I + J 의 아이디얼이라는 것을 따로 말하지 않는다. 이 항목은 그것을 (1)에, (S + I)/I 가 R/I 의 부분환 π_I(S) 와 같은 환이라는 것을 (2)에 둔다. 증명은 출처의 군의 제2 동형 정리 Theorem 11.12 의 증명(p.136–137)과 같은 길이다. 출처는 h 를 hN 으로 보내는 H → HN/N 에 제1 동형 정리를 쓰고, 이 항목은 표준 준동형을 S 로 제한한 S → R/I 에 환의 제1 동형 정리를 쓴다. 예시 '상수 다항식과 Xℤ[X]'의 상수 다항식 전체가 ℤ 와 동형인 부분환이라는 것은 출처 연습문제 17.28(p.222, 단위원을 갖는 가환환 R 에서 R[x] 가 R 과 동형인 부분환을 가짐을 보여라)의 R = ℤ 인 경우이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 주장(환판 유도 준동형)을 검색으로, 진술과 직관의 경계 경우를 확인."
added: 2026-12-03
---

:::statement
$(R, +, \cdot)$가 [[ring|환]]이라 하자. 부분환은 [[subring|부분환]]의 것, 아이디얼은 [[ideal|아이디얼]]의 것이고, 몫환 $R/I$와 그 원소 $a + I$, 그 덧셈과 곱셈, 표준 준동형은 [[quotient-ring|몫환]]의 것이며, 환 준동형, 환 동형사상과 $\cong$은 [[ring-homomorphism|환 준동형]]의 것이다. $S$가 $R$의 부분환이고 $I$가 $R$의 아이디얼이라 하고
$$S + I = \{s + a : s \in S,\ a \in I\}$$
로 쓴다. $S$는 아이디얼이 아니어도 된다. $S$가 아이디얼이면 $S + I$는 아이디얼의 (8)의 (ii)의 두 아이디얼의 합과 같은 집합이다. $\pi_I : R \to R/I$, $\pi_I(a) = a + I$는 몫환의 (5)의 표준 준동형이고, $X \subseteq R$에 대하여 $\pi_I(X) = \{x + I : x \in X\}$이다.

1. (두 몫환이 뜻을 갖는다) $S + I$는 $R$의 부분환이고 $S \subseteq S + I$, $I \subseteq S + I$이며, $I$는 환 $S + I$의 아이디얼이다. 또 $S \cap I$는 환 $S$의 아이디얼이다. 따라서 몫환 $(S + I)/I$와 $S/(S \cap I)$가 있다.
2. (몫환 $(S + I)/I$) 각 $x \in S + I$에서 환 $S + I$ 안에서 만든 잉여류 $x + I$는 $R$ 안에서 만든 $x + I$와 같은 집합이다. $(S + I)/I = \pi_I(S) = \{s + I : s \in S\}$이고, 이 집합은 환 $R/I$의 부분환이며, 몫환 $(S + I)/I$의 덧셈과 곱셈은 $R/I$의 덧셈과 곱셈을 $\pi_I(S)$로 제한한 것이다. 곧 몫환 $(S + I)/I$는 $R/I$의 부분환 $\pi_I(S)$와 같은 환이다.
3. (환의 제2 동형 정리) 함수 $\sigma : S/(S \cap I) \to (S + I)/I$로서 모든 $s \in S$에서
   $$\sigma\bigl(s + (S \cap I)\bigr) = s + I$$
   인 것이 정확히 하나 있고, $\sigma$는 환 $S/(S \cap I)$에서 환 $(S + I)/I$로의 환 동형사상이다. 따라서
   $$S/(S \cap I) \cong (S + I)/I$$
   이다. 여기서 $s + (S \cap I)$는 환 $S$ 안에서 만든 잉여류이다.
:::

:::english
Let $(R, +, \cdot)$ be a ring. Subrings, ideals, the quotient ring $R/I$ with its elements $a + I$, its addition and multiplication and the canonical homomorphism, and ring homomorphisms, ring isomorphisms and $\cong$ are as in the corresponding entries. Let $S$ be a subring of $R$, let $I$ be an ideal of $R$, and write
$$S + I = \{s + a : s \in S,\ a \in I\}.$$
$S$ need not be an ideal. If $S$ is an ideal, then $S + I$ is the same set as the sum of two ideals in item (8)(ii) of the entry on ideals. $\pi_I : R \to R/I$, $\pi_I(a) = a + I$, is the canonical homomorphism of item (5) of the entry on quotient rings, and for $X \subseteq R$ we write $\pi_I(X) = \{x + I : x \in X\}$.

1. (Both quotient rings make sense) $S + I$ is a subring of $R$ with $S \subseteq S + I$ and $I \subseteq S + I$, and $I$ is an ideal of the ring $S + I$. Also $S \cap I$ is an ideal of the ring $S$. Hence the quotient rings $(S + I)/I$ and $S/(S \cap I)$ exist.
2. (The quotient ring $(S + I)/I$) For each $x \in S + I$, the coset $x + I$ formed in the ring $S + I$ is the same set as the coset $x + I$ formed in $R$. We have $(S + I)/I = \pi_I(S) = \{s + I : s \in S\}$; this set is a subring of the ring $R/I$, and the addition and multiplication of the quotient ring $(S + I)/I$ are the restrictions to $\pi_I(S)$ of those of $R/I$. That is, the quotient ring $(S + I)/I$ is the same ring as the subring $\pi_I(S)$ of $R/I$.
3. (Second isomorphism theorem for rings) There is exactly one function $\sigma : S/(S \cap I) \to (S + I)/I$ such that
   $$\sigma\bigl(s + (S \cap I)\bigr) = s + I$$
   for every $s \in S$, and $\sigma$ is a ring isomorphism from the ring $S/(S \cap I)$ to the ring $(S + I)/I$. Therefore
   $$S/(S \cap I) \cong (S + I)/I.$$
   Here $s + (S \cap I)$ is the coset formed in the ring $S$.
:::

## 직관

$S$의 원소 $s$, $t$가 $R/I$에서 같은 원소 $s + I = t + I$를 주는 것은 $s - t \in I$일 때입니다. 그런데 $s - t$는 처음부터 $S$에 들어 있으므로, 이것은 $s - t \in S \cap I$와 같습니다. 그래서 $S$의 원소를 "$R/I$에서 같은 원소를 주면 같다"로 묶은 것은 $S$를 $S \cap I$로 나눈 몫환 $S/(S \cap I)$이고, $S$의 원소가 $R/I$에서 닿는 곳 전체는 $\pi_I(S)$입니다. 두 쪽이 하나씩 짝지어진다는 것이 이 정리이고, $\pi_I(S)$를 몫환의 꼴로 쓴 것이 $(S + I)/I$입니다.

비유로, 한 학교의 학생 전체를 반으로 나눈 것을 $R/I$라 하고 그 가운데 어느 동아리의 회원($S$)만 본다고 합시다. "회원이 하나라도 있는 반의 목록"과 "회원을 같은 반이면 같다고 묶은 것"은 하나씩 짝지어집니다. 회원이 있는 반의 목록이 $\pi_I(S)$, 곧 $(S + I)/I$에 해당하고, 같은 반에 든 두 회원의 차이가 $S$에도 $I$에도 든다는 것이 $S \cap I$로 나누는 것에 해당합니다. 비유와 달리 수학에서는 $S$의 원소 하나가 $R/I$의 원소 하나를 정하는 함수 $\pi_I$가 있어서, 이 짝짓기가 덧셈과 곱셈까지 보존합니다.

군론 2의 [[second-isomorphism-theorem|제2 동형 정리]]에서 부분군 $H$와 정규부분군 $N$의 곱 $HN$이 하던 일을 여기서는 덧셈으로 쓴 $S + I$가 합니다. 덧셈만 보면 같은 정리이고, 환에서는 $S + I$가 곱셈에도 닫혀 있다는 것과 몫환의 곱이 보존된다는 것을 더 확인합니다. 증명은 표준 준동형 $\pi_I$를 $S$로 제한한 환 준동형에 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]를 쓰는 것입니다.

## 증명

:::idea
표준 준동형 $\pi_I$를 부분환 $S$로 제한한 환 준동형 $S \to R/I$의 상은 $\pi_I(S) = (S + I)/I$이고 핵은 $S \cap I$이다. 환의 제1 동형 정리에 넣으면 끝난다.
:::

:::hint
$x = s + a$이고 $a \in I$이면 $x - s = a \in I$이므로 $x + I = s + I$이다.
:::

:::hint
$s \in S$에서 $s + I = 0 + I$인 것은 정확히 $s \in I$일 때이다.
:::

:::proof
아래에서 "부분환의 ($k$)"는 [[subring|부분환]]의 ($k$), "아이디얼의 ($k$)"는 [[ideal|아이디얼]]의 ($k$), "몫환의 ($k$)"는 [[quotient-ring|몫환]]의 ($k$), "준동형의 ($k$)"는 [[ring-homomorphism|환 준동형]]의 ($k$)이다. [[ring|환]]의 정의에 의해 $(R, +)$는 아벨군이므로 합과 차의 순서를 바꾸고 묶음을 바꿀 수 있다. 예컨대 $(s + a) - (t + b) = (s - t) + (a - b)$이다.

**(1)** *$S + I$는 부분환이다.* 부분환의 (1)과 아이디얼의 (2), (1)에 의해 $0 \in S$, $0 \in I$이므로 $0 = 0 + 0 \in S + I$이다. $x = s + a$, $y = t + b$ ($s, t \in S$, $a, b \in I$)라 하자. $x - y = (s - t) + (a - b)$이고 부분환의 (2)에 의해 $s - t \in S$, 아이디얼의 (1)에 의해 $a - b \in I$이므로 $x - y \in S + I$이다. 분배법칙에 의해
$$
\begin{aligned}
xy &= (s + a)(t + b) \\
&= st + \bigl((sb + at) + ab\bigr)
\end{aligned}
$$
이다. 부분환의 정의에 의해 $st \in S$이고, 왼쪽 흡수에 의해 $sb \in I$, $ab \in I$, 오른쪽 흡수에 의해 $at \in I$이며, $I$는 덧셈에 닫혀 있으므로 $(sb + at) + ab \in I$이다. 따라서 $xy \in S + I$이고, 부분환의 (2)에 의해 $S + I$는 $R$의 부분환이다. $s \in S$이면 $s = s + 0$이고 $a \in I$이면 $a = 0 + a$이므로 $S \subseteq S + I$, $I \subseteq S + I$이다.

*$I$는 환 $S + I$의 아이디얼이다.* 아이디얼의 (1)의 판정법을 환 $S + I$에서 쓴다. $I \subseteq S + I$이고 $0 \in I$이다. 부분환의 (1)에 의해 $S + I$의 원소끼리의 차와 곱은 환 $S + I$에서 계산한 것과 $R$에서 계산한 것이 같다. $a, b \in I$이면 $a - b \in I$이고, $r \in S + I$, $a \in I$이면 $r \in R$이므로 $R$에서의 흡수에 의해 $ra \in I$, $ar \in I$이다.

*$S \cap I$는 환 $S$의 아이디얼이다.* 아이디얼의 (1)을 환 $S$에서 쓴다. $0 \in S \cap I$이다. $a, b \in S \cap I$이면 $a - b$는 $S$에도 $I$에도 들어 있다. $r \in S$, $a \in S \cap I$이면 $S$가 곱셈에 닫혀 있으므로 $ra, ar \in S$이고, $r \in R$이므로 $R$에서의 흡수에 의해 $ra, ar \in I$이다. 부분환의 (1)에 의해 이 차와 곱은 환 $S$에서 계산한 것과 같다.

**(2)** 환 $S + I$의 몫환에서 $x$의 잉여류는 [[left-coset|잉여류]]의 (8)의 덧셈 표기로 $\{x + a : a \in I\}$이고, 부분환의 (1)에 의해 이 덧셈은 $R$의 덧셈과 같으므로 $R$ 안에서 만든 $x + I$와 같은 집합이다. 따라서 $(S + I)/I = \{x + I : x \in S + I\}$이다. $x = s + a$ ($s \in S$, $a \in I$)이면 $x - s = a \in I$이므로 몫환의 (3)에 의해 $x + I = s + I$이다. 거꾸로 $s \in S$이면 (1)에 의해 $s \in S + I$이다. 따라서 $(S + I)/I = \{s + I : s \in S\} = \pi_I(S)$이다.

몫환의 (5)에 의해 $\pi_I$는 환 준동형이므로 준동형의 (3)의 (i)에 의해 $\pi_I(S)$는 $R/I$의 부분환이다. $x, y \in S + I$이면 몫환 $(S + I)/I$에서 $(x + I) + (y + I) = (x + y) + I$이고 $(x + I)(y + I) = xy + I$이다(몫환의 진술 머리와 (2)를 환 $S + I$에 쓴 것). 부분환의 (1)에 의해 여기의 $x + y$와 $xy$는 $R$에서 계산한 것과 같으므로, 이 두 값은 $R/I$에서의 합과 곱과 같다. 곧 몫환 $(S + I)/I$의 두 연산은 $R/I$의 두 연산을 $\pi_I(S)$로 제한한 것이고, [[subring|부분환]]의 정의와 [[binary-operation|이항연산]]의 (3)에 의해 이것은 부분환 $\pi_I(S)$의 두 연산이다.

**(3)** $\varphi = \pi_I|_S : S \to R/I$, 곧 $\pi_I$의 $S$로의 [[adding-or-removing-an-element|제한]]이라 하자. 준동형의 (3)의 (ii)에 의해 $\varphi$는 환 $S$에서 환 $R/I$로의 환 준동형이고 모든 $s \in S$에서 $\varphi(s) = s + I$이다. 그 상은 $\varphi(S) = \pi_I(S)$이고, (2)에 의해 환 $\varphi(S)$는 몫환 $(S + I)/I$와 같은 환이다. 몫환의 (3)에 의해 $s \in S$에서 $\varphi(s) = 0 + I$인 것은 정확히 $s \in I$일 때이므로 $\operatorname{Ker} \varphi = S \cap I$이다.

[[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (1)을 $\varphi$에 쓰면, 함수 $\eta : S/(S \cap I) \to \varphi(S)$로서 모든 $s \in S$에서 $\eta\bigl(s + (S \cap I)\bigr) = \varphi(s) = s + I$인 것이 정확히 하나 있고, $\eta$는 환 동형사상이다. 앞 문단에 의해 $\varphi(S)$는 환 $(S + I)/I$이므로 $\sigma = \eta$가 (3)의 함수이고, 그런 함수가 정확히 하나라는 것도 그 정리에서 온다. 준동형의 정의에 의해 $S/(S \cap I) \cong (S + I)/I$이다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ의 4ℤ와 6ℤ]
[[ring-examples|환의 예]]의 환 $\mathbb{Z}$에서 $S = 4\mathbb{Z}$는 부분환이고([[subring|부분환]]의 (4)) $I = 6\mathbb{Z}$는 아이디얼입니다([[ideal|아이디얼]]의 (7)).

$S + I = 2\mathbb{Z}$입니다. $4a + 6b = 2(2a + 3b)$이므로 $S + I \subseteq 2\mathbb{Z}$이고, 정수 $k$에서 $2k = 4(2k) + 6(-k)$이므로 $2\mathbb{Z} \subseteq S + I$입니다. $S \cap I = 12\mathbb{Z}$입니다. $12c = 4(3c) = 6(2c)$이므로 $12\mathbb{Z} \subseteq S \cap I$이고, 거꾸로 $x = 4a = 6b$이면 [[integer-cancellation|정수 곱셈의 소거 법칙]]으로 $2a = 3b$를 얻고, $3$은 [[prime-number|소수]]이며 $3 \nmid 2$이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $3 \mid a$이고 $x = 12c$ 꼴입니다.

[[division-theorem|나눗셈 정리]]로 $k = 3q + r$ ($0 \le r \le 2$)로 쓰면 $4k + 12\mathbb{Z} = 4r + 12\mathbb{Z}$이므로 $S/(S \cap I) = \{0 + 12\mathbb{Z}, 4 + 12\mathbb{Z}, 8 + 12\mathbb{Z}\}$이고, 같은 방법으로 $(S + I)/I = \{0 + 6\mathbb{Z}, 2 + 6\mathbb{Z}, 4 + 6\mathbb{Z}\}$입니다. 각 몫환의 세 원소는 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 서로 다릅니다([[left-coset|잉여류]]의 (8)). (3)의 $\sigma$는 $0 + 12\mathbb{Z}$, $4 + 12\mathbb{Z}$, $8 + 12\mathbb{Z}$를 차례로 $0 + 6\mathbb{Z}$, $4 + 6\mathbb{Z}$, $8 + 6\mathbb{Z} = 2 + 6\mathbb{Z}$로 보냅니다.

곱셈도 맞습니다. 예컨대 $(8 + 12\mathbb{Z})(8 + 12\mathbb{Z}) = 64 + 12\mathbb{Z} = 4 + 12\mathbb{Z}$이고($64 - 4 = 12 \cdot 5$), $\sigma$로 옮긴 쪽에서도 $(2 + 6\mathbb{Z})(2 + 6\mathbb{Z}) = 4 + 6\mathbb{Z}$입니다. 또 $(4 + 12\mathbb{Z})(4k + 12\mathbb{Z}) = 16k + 12\mathbb{Z} = 4k + 12\mathbb{Z}$이므로 $4 + 12\mathbb{Z}$는 $S/(S \cap I)$의 곱셈의 항등원입니다. 환 $4\mathbb{Z}$에는 곱셈의 항등원이 없지만([[ring-examples|환의 예]]의 (4)) 그 몫환에는 있을 수 있습니다.
:::

:::example[상수 다항식과 Xℤ[X]]
[[polynomial-ring|다항식환]]의 (3)의 (i)에 의해 $\kappa : \mathbb{Z} \to \mathbb{Z}[X]$는 단사인 환 준동형이므로 $S = \kappa(\mathbb{Z})$, 곧 상수 다항식 전체는 $\mathbb{Z}[X]$의 부분환입니다([[ring-homomorphism|환 준동형]]의 (3)의 (i)). $I = X\mathbb{Z}[X]$는 아이디얼의 (6)의 주 아이디얼입니다.

$S \cap I = \{0\}$입니다. $\kappa(c) = Xg$이면 다항식환의 (4)의 (i)에 의해 $c = \operatorname{coef}_0(\kappa(c)) = \operatorname{coef}_0(Xg) = 0$이기 때문입니다. $S + I = \mathbb{Z}[X]$입니다. $f \in \mathbb{Z}[X]$에서 $c = f(0)$이라 하면 [[evaluation-homomorphism|대입 준동형]]의 (1), (2)에 의해 $(f - c)(0) = c - c = 0$이므로, [[factor-theorem-for-polynomials|나머지 정리와 인수 정리]]의 (2)에 의해 $X \mid f - c$, 곧 $f - c \in I$이고 $f = c + (f - c) \in S + I$입니다.

(3)에 의해 $\kappa(c) + \{0\}$을 $c + X\mathbb{Z}[X]$로 보내는 환 동형사상 $\kappa(\mathbb{Z})/\{0\} \to \mathbb{Z}[X]/X\mathbb{Z}[X]$가 있습니다. [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (4)의 (i)과 (5)에 의해 $\mathbb{Z} \cong \kappa(\mathbb{Z}) \cong \kappa(\mathbb{Z})/\{0\}$이므로, 환 준동형의 (6)의 (iv)에 의해 $\mathbb{Z} \cong \mathbb{Z}[X]/X\mathbb{Z}[X]$입니다. 합성한 동형사상은 정수 $c$를 $c + X\mathbb{Z}[X]$로 보냅니다.
:::

:::counterexample[ℝ의 부분환 ℤ와 아이디얼 ℝ]
$R = \mathbb{R}$, $S = \mathbb{Z}$, $I = \mathbb{R}$이라 합시다. [[subring|부분환]]의 (4)에 의해 $\mathbb{Z}$는 $\mathbb{R}$의 부분환이고 [[ideal|아이디얼]]의 (3)에 의해 $\mathbb{R}$은 $\mathbb{R}$의 아이디얼입니다. $S \cap I = \mathbb{Z}$는 (1)대로 환 $\mathbb{Z}$의 아이디얼이지만(아이디얼의 (3)), 아이디얼의 (2)에 의해 $\mathbb{R}$의 아이디얼이 아닙니다. 그래서 (1)의 "$S \cap I$는 환 $S$의 아이디얼이다"를 "$R$의 아이디얼이다"로 바꾸면 성립하지 않을 수 있습니다. 이때 $S + I = \mathbb{R}$이고, (3)은 $\mathbb{Z}/\mathbb{Z} \cong \mathbb{R}/\mathbb{R}$, 곧 원소가 하나인 두 영환이 동형이라는 것을 말합니다([[quotient-ring|몫환]]의 (4)의 (iii)).
:::

## 확인 질문

:::check[I ⊆ S이면 σ는 어떤 함수인가?]
$I \subseteq S$이면 $S \cap I = I$이고, $S$가 덧셈에 닫혀 있으므로 $S + I \subseteq S$이며 (1)에 의해 $S \subseteq S + I$이므로 $S + I = S$입니다. (1)에 의해 $I$는 환 $S$의 아이디얼이고, (3)의 $\sigma$는 몫환 $S/I$의 원소 $s + I$를 같은 원소 $s + I$로 보냅니다. 곧 $\sigma$는 $S/I$의 항등함수입니다.
:::

:::check[S ⊆ I이면 두 몫환은 무엇인가?]
$S \subseteq I$이면 $S \cap I = S$이고, $I$가 덧셈에 닫혀 있으므로 $S + I \subseteq I$이며 (1)에 의해 $I \subseteq S + I$이므로 $S + I = I$입니다. 두 몫환은 $S/S = \{S\}$와 $I/I = \{I\}$이고, [[quotient-ring|몫환]]의 (4)의 (iii)에 의해 둘 다 원소가 하나인 영환입니다. $\sigma$는 $S$를 $I$로 보냅니다.
:::
