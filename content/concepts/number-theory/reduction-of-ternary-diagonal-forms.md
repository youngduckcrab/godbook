---
title: 세 변수 대각형의 계수 정리하기
title_en: Reducing Ternary Diagonal Forms
aliases: [세 변수 대각형의 계수 정리, 계수를 둘씩 서로소로 만들기, ax² + by² + cz² 의 계수 줄이기, reduction of ternary diagonal quadratic forms, normalizing the coefficients of ax² + by² + cz²]
kind: lemma
field: number-theory
msc: ["11D09", "11E20"]
level: undergrad
summary: "0 이 아닌 유리수 a, b, c 를 계수로 갖는 방정식 ax² + by² + cz² = 0 을, 제곱 인수가 없고 둘씩 서로소인 정수를 계수로 갖는 같은 꼴의 방정식으로 바꾼다. 계수의 부호는 그대로이고, 유리수체가 단사로 들어가는 모든 체에서 두 방정식의 해가 일대일로 대응한다."
requires: [rational-numbers-field, squarefree-integer-for-quadratic-fields, greatest-common-divisor, squarefree-number, prime-number, well-ordering-principle, field, ring-homomorphism, injective-surjective-bijective, order-properties-of-reals, absolute-value]
proof: full
sources:
  - ref: liu-mcosker-legendre
    loc: "1절 Introduction, Theorem 1.1 바로 앞 문단, p.2"
    checked: original
    note: "출처는 계수를 0 이 아니고 제곱 인수가 없으며 공약수가 1 인 정수로 가정하는 것을 'It is natural to assume' 로 적고, 둘씩 서로소로 가정해도 되는 까닭으로 a, b 가 공약수 d 를 가지면 ax² + by² + cz² = 0 이 0 이 아닌 해를 갖는 것과 (a/d)x² + (b/d)y² + cdz² = 0 이 갖는 것이 같다는 것을 든다. 이 항목의 증명에서 공통 소인수를 옮기는 단계가 이것이다. 출처는 유리수해에 대해서만 말하고, 되풀이가 끝난다는 것과 다른 체에서의 해는 따로 다루지 않는다. (1)의 식 a = sa′u² 과 정렬 원리로 하는 증명, 부호와 체 K 에 관한 (2), (3)은 이 항목이 적은 것이다."
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, 첫 문단, p.1"
    checked: original
    note: "출처는 0 이 아닌 정수 a, b, c 에 대하여 'using a simple argument, we reduce to the case where the product abc is square-free' 라고 적고 그 논법은 적지 않는다. 곱 abc 가 제곱 인수가 없다는 것은 a, b, c 가 저마다 제곱 인수가 없고 둘씩 서로소라는 것과 같은 조건이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
유리수의 체 $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 것이고, 음수를 허락하는 "제곱 인수가 없는 정수"는 [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 것이며, 서로소는 [[greatest-common-divisor|최대공약수]]의 것이다. $a$, $b$, $c$는 $0$이 아닌 유리수이다.

1. (정리된 계수) 둘씩 서로소이고 저마다 제곱 인수가 없는 정수 $a'$, $b'$, $c'$과 양의 유리수 $s$, $u$, $v$, $w$가 있어
   $$
   \begin{gathered}
   a = s\,a'u^2, \\
   b = s\,b'v^2, \\
   c = s\,c'w^2
   \end{gathered}
   $$
   이다.

아래에서 $a'$, $b'$, $c'$, $s$, $u$, $v$, $w$는 (1)의 조건을 만족하는 수이다.

2. (부호) $a > 0$인 것은 정확히 $a' > 0$일 때이고, $b$와 $b'$, $c$와 $c'$도 그렇다.
3. (해의 대응) $K$가 [[field|체]]이고 $\varphi : \mathbb{Q} \to K$가 단사인 [[ring-homomorphism|환 준동형]]이라 하자. $K$의 원소 $x$, $y$, $z$의 순서쌍 $(x, y, z)$에
   $$
   \bigl(\varphi(u)x,\ \varphi(v)y,\ \varphi(w)z\bigr)
   $$
   를 대응시키는 것은, $K$에서
   $$
   \varphi(a)x^2 + \varphi(b)y^2 + \varphi(c)z^2 = 0
   $$
   의 해 전체의 집합에서
   $$
   \varphi(a')x^2 + \varphi(b')y^2 + \varphi(c')z^2 = 0
   $$
   의 해 전체의 집합으로 가는 [[injective-surjective-bijective|전단사]]이다. $(0, 0, 0)$에는 $(0, 0, 0)$이 대응한다. 따라서 두 방정식 가운데 하나가 $K$에서 $(0, 0, 0)$이 아닌 해를 가지면 다른 하나도 그렇다.
:::

:::english
The field $\mathbb{Q}$ of rational numbers is that of the item on the field of rational numbers, "squarefree integer", which allows negative integers, is that of the item on squarefree integers, and coprimality is that of the item on greatest common divisors. Let $a$, $b$, $c$ be nonzero rational numbers.

1. (Reduced coefficients) There are pairwise coprime integers $a'$, $b'$, $c'$, each of them squarefree, and positive rational numbers $s$, $u$, $v$, $w$ such that
   $$
   \begin{gathered}
   a = s\,a'u^2, \\
   b = s\,b'v^2, \\
   c = s\,c'w^2.
   \end{gathered}
   $$

Below, $a'$, $b'$, $c'$, $s$, $u$, $v$, $w$ are numbers satisfying the conditions in (1).

2. (Signs) $a > 0$ if and only if $a' > 0$, and likewise for $b$ and $b'$ and for $c$ and $c'$.
3. (Correspondence of solutions) Let $K$ be a field and $\varphi : \mathbb{Q} \to K$ an injective ring homomorphism. Assigning to a triple $(x, y, z)$ of elements $x$, $y$, $z$ of $K$ the triple
   $$
   \bigl(\varphi(u)x,\ \varphi(v)y,\ \varphi(w)z\bigr)
   $$
   is a bijection from the set of all solutions in $K$ of
   $$
   \varphi(a)x^2 + \varphi(b)y^2 + \varphi(c)z^2 = 0
   $$
   to the set of all solutions in $K$ of
   $$
   \varphi(a')x^2 + \varphi(b')y^2 + \varphi(c')z^2 = 0.
   $$
   The triple $(0, 0, 0)$ corresponds to $(0, 0, 0)$. Hence if one of the two equations has a solution in $K$ other than $(0, 0, 0)$, so does the other.
:::

## 직관

방정식 $ax^2 + by^2 + cz^2 = 0$에 $(0, 0, 0)$이 아닌 해가 있는지만 묻는다면 계수를 바꿀 여지가 많습니다. 식 전체에 $0$이 아닌 수를 곱해도 되고, 변수의 크기를 바꾸어 계수에 제곱을 곱하거나 나누어도 됩니다. 이 두 가지만으로 계수를 다루기 좋은 정수로 만들 수 있다는 것이 이 항목입니다.

$a$가 $p^2$으로 나누어떨어지면 $p$를 $x$ 쪽으로 옮깁니다. $a$와 $b$가 모두 $p$로 나누어떨어지면 식 전체를 $p$로 나눕니다. 그러면 $c$가 $c/p$가 되는데, $c/p = cp/p^2$이므로 분모의 $p^2$을 $z$ 쪽으로 옮기면 새 계수는 $cp$입니다. 두 계수에서 $p$가 하나씩 사라지고 남은 계수에 하나가 생기므로, 세 계수의 곱은 $p$로 나눈 만큼 작아집니다. 작아지기만 하는 자연수는 언젠가 멈추고, 멈춘 자리가 원하는 꼴입니다.

(3)에서 $\varphi$를 쓰는 것은 같은 계수를 여러 체에서 읽기 위해서입니다. $K = \mathbb{Q}$이고 $\varphi$가 항등함수이면 유리수해의 이야기이고, $K = \mathbb{R}$이고 $\varphi$가 포함 함수이면 실수해의 이야기입니다. 해를 옮기는 데 드는 수 $u$, $v$, $w$는 유리수이므로 어느 체에서나 같은 식으로 옮길 수 있습니다. $s$를 양수로 잡아 두면 (2)처럼 부호도 그대로 남습니다.

## 증명

:::idea
$a = sAu^2$, $b = sBv^2$, $c = sCw^2$ 꼴로 쓰는 방법 가운데 $|ABC|$가 가장 작은 것을 잡는다. 그것이 조건을 만족하지 않으면 더 작은 것을 만들 수 있다.
:::

:::hint
$A = pA_1$, $B = pB_1$이면 $sA u^2 = (sp)A_1u^2$이다. 같은 $sp$로 $sCw^2$을 쓰려면 $w$를 무엇으로 바꾸어야 하는가?
:::

:::proof
**(1).** $0$이 아닌 정수 $A$, $B$, $C$에 대하여, $a = sAu^2$, $b = sBv^2$, $c = sCw^2$인 양의 유리수 $s$, $u$, $v$, $w$가 있으면 $(A, B, C)$를 이 증명에서 *가능한* 세 정수라 하자. 가능한 $(A, B, C)$의 [[absolute-value|절댓값]] $|ABC|$ 전체의 집합을 $M$이라 하면 $M \subseteq \mathbb{N}$이다.

$M$은 공집합이 아니다. [[rational-numbers-field|유리수체]]의 (3)에 의해 $da$, $db$, $dc$가 모두 정수인 자연수 $d$가 있고, $s = 1/d$, $u = v = w = 1$로 두면 $(da, db, dc)$가 가능하다. [[well-ordering-principle|정렬 원리]]에 의해 $M$에는 최소 원소가 있다. $|ABC|$가 그 최소 원소인 가능한 $(A, B, C)$와 그때의 $s$, $u$, $v$, $w$를 잡는다. 이 $(A, B, C)$가 조건을 만족한다는 것을 보인다.

*제곱 인수가 없다.* $p^2 \mid A$인 [[prime-number|소수]] $p$가 있다고 하고 $A = p^2A_1$이라 하자. $a = sA_1(pu)^2$이므로 $(A_1, B, C)$도 가능하다. 그런데 $|A_1BC| = |ABC|/p^2 < |ABC|$이므로 최소라는 것에 모순이다. 따라서 모든 소수 $p$에서 $p^2 \nmid A$이고, [[squarefree-integer-for-quadratic-fields|제곱 인수가 없는 정수]]의 (1)의 (i)에 의해 $A$는 제곱 인수가 없는 정수이다. $B$, $C$에 대해서도 같다.

*둘씩 서로소이다.* $\gcd(A, B) \ne 1$이라 하자. 그러면 $\gcd(A, B) \ge 2$이므로 이것을 나누는 소수 $p$가 있고([[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)), $p \mid A$이고 $p \mid B$이다. $A = pA_1$, $B = pB_1$이라 하자. 그러면
$$
\begin{aligned}
a &= (sp)\,A_1\,u^2, \\
b &= (sp)\,B_1\,v^2, \\
c &= (sp)\,(pC)\left(\frac{w}{p}\right)^2
\end{aligned}
$$
이고 $sp$, $u$, $v$, $w/p$는 양의 유리수이므로 $(A_1, B_1, pC)$도 가능하다. 그런데 $|A_1B_1 \cdot pC| = |ABC|/p < |ABC|$이므로 모순이다. 이 계산은 $p$가 $C$를 나누는지와 상관없다. $a$, $b$, $c$의 자리를 바꾸어 같은 계산을 하면 $\gcd(B, C) = 1$과 $\gcd(C, A) = 1$을 얻는다.

$a' = A$, $b' = B$, $c' = C$로 두면 된다.

**(2).** $s > 0$이고 $u^2 > 0$이므로 $a = (su^2)a'$의 부호는 $a'$의 부호와 같다([[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iv)). 나머지도 같다.

**(3).** 먼저 $\varphi(1)\varphi(1) = \varphi(1)$이고, $\varphi$가 단사이므로 $\varphi(1) \ne \varphi(0) = 0$이다. 체 $K$에서 $\varphi(1)$로 나누면 $\varphi(1) = 1$이다. $r$이 $0$이 아닌 유리수이면 $\varphi(r)\varphi(r^{-1}) = \varphi(1) = 1$이므로 $\varphi(r) \ne 0$이고 $\varphi(r)^{-1} = \varphi(r^{-1})$이다.

$x, y, z \in K$에 대하여 $X = \varphi(u)x$, $Y = \varphi(v)y$, $Z = \varphi(w)z$라 하자. $\varphi$는 합과 곱을 보존하므로
$$
\begin{aligned}
&\varphi(a)x^2 + \varphi(b)y^2 + \varphi(c)z^2 \\
&\quad = \varphi(s)\bigl(\varphi(a')X^2 + \varphi(b')Y^2 \\
&\quad\qquad\qquad + \varphi(c')Z^2\bigr)
\end{aligned}
$$
이다. $\varphi(s) \ne 0$이고 체에는 영인자가 없으므로([[field|가역원과 체]]의 (3)), 왼쪽이 $0$인 것은 정확히 괄호 안이 $0$일 때이다. 곧 $(x, y, z)$가 첫째 방정식의 해인 것은 정확히 $(X, Y, Z)$가 둘째 방정식의 해일 때이다.

$\varphi(u)$, $\varphi(v)$, $\varphi(w)$는 $0$이 아니므로 $(X, Y, Z)$에 $\bigl(\varphi(u^{-1})X,\ \varphi(v^{-1})Y,\ \varphi(w^{-1})Z\bigr)$를 대응시키는 것이 거꾸로 가는 대응이다. 방금 보인 것에 의해 두 대응은 두 해의 집합 사이를 오가고, 차례로 하면 어느 쪽에서 시작해도 제자리로 온다. 따라서 진술의 대응은 전단사이다. $(0, 0, 0)$이 $(0, 0, 0)$으로 가므로 $(0, 0, 0)$이 아닌 해는 $(0, 0, 0)$이 아닌 해로 가고, 거꾸로도 그렇다.
:::

## 예시와 반례

:::example[33x² + 22y² − 6z² = 0 을 정리하기]
$11$은 $33$과 $22$를 나누므로 $(33, 22, -6)$을 $(3, 2, -66)$으로 바꿉니다. $3$은 $3$과 $-66$을 나누므로 $(1, 6, -22)$로, $2$는 $6$과 $-22$를 나누므로 $(2, 3, -11)$로 바꿉니다. 세 수는 제곱 인수가 없고 둘씩 서로소입니다. 옮긴 것을 모으면 $s = 66$, $u = 1/2$, $v = 1/3$, $w = 1/11$이고
$$
\begin{gathered}
33 = 66 \cdot 2 \cdot \tfrac{1}{4}, \\
22 = 66 \cdot 3 \cdot \tfrac{1}{9}, \\
-6 = 66 \cdot (-11) \cdot \tfrac{1}{121}
\end{gathered}
$$
입니다.

$2X^2 + 3Y^2 - 11Z^2 = 0$은 해 $(2, 1, 1)$을 갖습니다. $x = X/u$, $y = Y/v$, $z = Z/w$로 되돌리면 원래 방정식의 해 $(4, 3, 11)$을 얻습니다. 실제로 $33 \cdot 16 + 22 \cdot 9 - 6 \cdot 121 = 528 + 198 - 726 = 0$입니다.
:::

:::example[12x² − 18y² + (5/2)z² = 0 을 정리하기]
분모를 없애면 $\frac{1}{2}(24, -36, 5)$입니다. $24 = 6 \cdot 2^2$이고 $-36 = (-1) \cdot 6^2$이므로 $s = 1/2$이고
$$
\begin{gathered}
a' = 6,\quad b' = -1,\quad c' = 5, \\
u = 2,\quad v = 6,\quad w = 1
\end{gathered}
$$
입니다. $6$, $-1$, $5$는 둘씩 서로소이므로 더 할 일이 없습니다. $a > 0$, $b < 0$, $c > 0$이라는 부호도 그대로입니다.
:::

:::counterexample[정수해가 정수해로 가지 않는 예]
(3)의 대응은 $K$의 원소 사이의 대응이고, 정수해를 정수해로 보낸다는 말이 아닙니다. $\mathbb{Q}$에서 $x^2 - 4y^2 - 3z^2 = 0$을 $s = 1$, $u = 1$, $v = 2$, $w = 1$로 정리하면 $X^2 - Y^2 - 3Z^2 = 0$입니다. 둘째 방정식의 정수해 $(1, 1, 0)$에 대응하는 첫째 방정식의 해는 $(1, 1/2, 0)$이고 정수해가 아닙니다. 분모를 곱해 $(2, 1, 0)$으로 바꾸면 정수해가 되므로, $(0, 0, 0)$이 아닌 정수해가 있는지는 여전히 두 방정식에서 같습니다.
:::

:::counterexample[유리수체가 들어가지 않는 체]
(3)에서 $\varphi$가 있다는 조건은 뺄 수 없습니다. $(1, 5, 5)$를 정리하면 $s = 5$, $u = 1/5$, $v = w = 1$이고 $(5, 1, 1)$이 됩니다. 이제 $K = \mathbb{Z}_5$로 하고 계수를 법 $5$의 동치류로 읽어 봅시다. $5$는 $0$이 되므로 원래 방정식은 $x^2 = 0$, 정리한 방정식은 $y^2 + z^2 = 0$입니다. $\mathbb{Z}_5$에서 앞의 것은 $x = 0$인 $25$개의 해를, 뒤의 것은 $45$개의 해를 갖습니다. $z^2 = -y^2$이고 $-1 = 2^2$이므로 $z = 2y$이거나 $z = -2y$여서 $(y, z)$가 $9$쌍이고, $x$는 아무것이나 되기 때문입니다. 개수가 다르므로 두 해의 집합 사이에는 전단사가 없습니다. $u = 1/5$을 $\mathbb{Z}_5$로 옮길 수 없는 것이 까닭입니다.
:::

## 확인 질문

:::check[$10x^2 - 14y^2 + 35z^2 = 0$의 계수를 정리하고 $s$, $u$, $v$, $w$를 구해 봅시다.]
$10 = 2 \cdot 5$, $14 = 2 \cdot 7$, $35 = 5 \cdot 7$이므로 세 소수가 저마다 두 계수에 들어 있습니다. $2$, $5$, $7$을 차례로 옮기면 $(7, -5, 2)$를 얻습니다. $s = 70$, $u = 1/7$, $v = 1/5$, $w = 1/2$입니다. 확인하면 $70 \cdot 7/49 = 10$, $70 \cdot (-5)/25 = -14$, $70 \cdot 2/4 = 35$입니다.
:::

:::check[증명에서 $|ABC|$가 가장 작은 것을 잡지 않고 "공통 소인수를 옮기는 일을 되풀이한다"고만 하면 무엇이 빠집니까?]
되풀이가 끝난다는 까닭이 빠집니다. 공통 소인수 $p$를 $A$, $B$에서 떼면 $C$는 $pC$로 커지므로, 계수 하나하나를 보아서는 끝난다는 것이 보이지 않습니다. 끝나는 것은 자연수 $|ABC|$가 옮길 때마다 작아지기 때문이고, 증명은 이것을 [[well-ordering-principle|정렬 원리]]로 한 번에 말한 것입니다.
:::
