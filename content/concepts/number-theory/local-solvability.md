---
title: 국소에서 풀린다는 것
title_en: Local Solvability
aliases: [국소 가해성, 모든 곳에서 국소에서 풀린다, 원시해, "everywhere locally solvable", locally solvable, "primitive solution"]
kind: definition
field: number-theory
msc: ["11D88", "11S05"]
level: undergrad
summary: "유리수를 계수로 갖는 방정식이 실수체에서도 풀리고 모든 소수 p 에 대하여 p진수체에서도 풀리면 모든 곳에서 국소에서 풀린다고 한다. 유리수체에서 풀리는 방정식은 모든 곳에서 국소에서 풀린다. 유리수의 제곱인지는 실수체와 모든 p진수체에서 제곱인지로 판정된다. 세 변수의 지수가 같으면 p진수체의 해는 좌표가 모두 p진 정수이고 적어도 하나가 가역원인 해로, 유리수체의 해는 세 좌표를 모두 나누는 소수가 없는 정수해로 고칠 수 있다."
requires: [prime-number, divisibility, rational-numbers-field, field, finite-products-in-a-commutative-ring, ring-homomorphism, evaluation-homomorphism, square-root-exists, order-properties-of-reals, well-ordering-principle, absolute-value, exponent-of-a-prime-in-a-rational-number, congruence-modulo-n, p-adic-numbers, p-adic-integers, hensel-lemma-examples]
sources:
  - ref: aitken-lemmermeyer-hasse
    loc: "2. Background, p.2 의 둘째, 셋째 문단과 Theorem 2 뒤의 문단, p.3 의 Example 2 와 Theorem 3; Appendix A, Proposition 4, p.15"
    checked: original
    note: "출처는 0 이 아닌 해를 'nontrivial', 최대공약수가 1 인 정수해를 'primitive' 라 하고, 소수 p 의 모든 거듭제곱을 법으로 하는 원시해가 있을 때 'p-locally solvable', 모든 소수에서 그렇고 0 이 아닌 실수해가 있을 때 'locally solvable' 이라 한다. 이 항목은 법 pᵏ 의 합동식 대신 p진수체의 해로 정의한다. 정수 계수의 동차식에서 두 정의가 같다는 것이 출처의 Proposition 4 이고, (3)의 (ii)는 그 한 방향이다. 출처는 실수체를 ∞ 라는 첨자를 붙여 p진수체와 나란히 적기도 한다(p.3). (1)은 출처의 'Global solvability clearly implies local solvability' 이고, (4)는 p.2 의 셋째 문단에 동차성에서 나온다고 적혀 있다. Example 2 가 인용하는 가우스의 정리(홀수인 모든 소수를 법으로 제곱인 정수는 제곱수이다)는 (2)와 같은 종류의 사실이다."
  - ref: caruso-p-adic-computations
    loc: "1.3.2절 Local-global principle, 식 (1.4)와 그 뒤, p.15"
    checked: original
    note: "출처는 유리수 계수의 다항식 방정식이 유리수해를 가지면 모든 소수 p 에 대하여 p진수해를 갖는다는 것을 유리수체가 p진수체에 들어간다는 것으로 설명하고, 거꾸로를 묻는 것이 국소–대역 원리라고 소개한다. (1)과 같은 생각이다."
  - ref: stein-algebraic-number-theory
    loc: "14.2.4절 The Local-to-Global Principle of Hasse and Minkowski, Theorem 14.2.14 와 그 앞 문장, p.153"
    checked: original
    note: "출처는 동차인 방정식의 'nontrivial solution' 을 모든 좌표가 0 은 아닌 해로 정하고, 변수가 여럿인 이차 방정식에서 실수체와 모든 p진수체의 해를 유리수해와 비교한다. 직관 절이 이 정리의 이름을 든다. 증명은 다른 책을 가리킨다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]를 나타낸다. 유리수의 체 $\mathbb{Q}$는 [[rational-numbers-field|유리수체]]의 것이고, $\mathbb{R}$는 실수의 체이다. $p$진수체 $\mathbb{Q}_p$, $p$진 절댓값 $|\cdot|_p$, 환 준동형 $j_p : \mathbb{Q} \to \mathbb{Q}_p$와 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\widehat{\mathbb{Z}}_p$와 그 합동은 [[p-adic-integers|p진 정수환]]의 것이다. 체의 원소의 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고, 다항식에 대입한 값과 근은 [[evaluation-homomorphism|대입 준동형]]의 것이다.

**체에서 풀린다.** $K$가 $\mathbb{Q}$, $\mathbb{R}$이거나 어떤 소수 $p$에 대한 $\mathbb{Q}_p$라 하자. 다음 두 종류의 방정식을 다룬다. 계수는 모두 유리수이고, $K$에서 읽는다.

- (가) $a$, $b$, $c$가 $0$이 아닌 유리수이고 $k$, $l$, $m$이 자연수일 때, 방정식
  $$
  ax^k + by^l + cz^m = 0.
  $$
  $(x, y, z) \ne (0, 0, 0)$이고 이 식을 만족하는 $K$의 원소의 순서쌍 $(x, y, z)$가 있을 때 이 방정식이 **$K$에서 풀린다**고 한다. $(0, 0, 0)$은 늘 식을 만족하므로 세지 않는다.
- (나) $f \in \mathbb{Q}[X]$일 때, 방정식 $f(x) = 0$. $f$의 근이 $K$에 있을 때 이 방정식이 **$K$에서 풀린다**고 한다.

항을 옮겨 적은 방정식에도 같은 말을 쓴다. 예를 들어 $x^2 + y^2 = 3z^2$은 $a = b = 1$, $c = -3$인 (가)의 방정식이다.

**국소에서 풀린다.** (가)나 (나)의 방정식이 $\mathbb{R}$에서 풀리고 모든 소수 $p$에 대하여 $\mathbb{Q}_p$에서 풀릴 때, 이 방정식이 **모든 곳에서 국소에서 풀린다**(everywhere locally solvable)고 한다.

다음이 성립한다.

1. (유리수해가 있으면 국소에서 풀린다) (가)나 (나)의 방정식이 $\mathbb{Q}$에서 풀리면 모든 곳에서 국소에서 풀린다.
2. (유리수의 제곱) $r$가 유리수라 하자. $r = s^2$인 유리수 $s$가 있는 것은 정확히, $r = s^2$인 실수 $s$가 있고 모든 소수 $p$에 대하여 $r = s^2$인 $s \in \mathbb{Q}_p$가 있을 때이다. 곧 $f = X^2 - r$이면, $f(x) = 0$이 $\mathbb{Q}$에서 풀리는 것은 정확히 모든 곳에서 국소에서 풀릴 때이다.

아래에서 (가)의 방정식의 세 지수가 같다고 하자. 곧 $k$가 자연수이고 방정식은 $ax^k + by^k + cz^k = 0$이다.

3. ($\mathbb{Q}_p$의 원시해) 이 방정식을 만족하는 $x, y, z \in \widehat{\mathbb{Z}}_p$ 가운데 적어도 하나가 $\widehat{\mathbb{Z}}_p$의 가역원인 $(x, y, z)$를 이 방정식의 $\mathbb{Q}_p$에서의 **원시해**(primitive solution)라 한다.
   - (i) 방정식이 $\mathbb{Q}_p$에서 풀리는 것은 정확히 $\mathbb{Q}_p$에서의 원시해가 있을 때이다.
   - (ii) $a$, $b$, $c$가 정수이고 방정식이 $\mathbb{Q}_p$에서 풀리면, 모든 자연수 $n$에 대하여
     $$
     \begin{gathered}
     ax^k + by^k + cz^k \\
     \equiv 0 \pmod{p^n}
     \end{gathered}
     $$
     이고 셋 가운데 적어도 하나가 $p$로 나누어떨어지지 않는 정수 $x$, $y$, $z$가 있다.
4. (공약수를 없앤 정수해) 방정식이 $\mathbb{Q}$에서 풀리는 것은 정확히, 이 방정식을 만족하는 정수 $x$, $y$, $z$로서 셋을 모두 나누는 소수가 없는 것이 있을 때이다.
:::

:::english
Let $p$ denote a prime number. The field $\mathbb{Q}$ of rational numbers is that of the entry on the field of rational numbers, and $\mathbb{R}$ is the field of real numbers. The field $\mathbb{Q}_p$ of $p$-adic numbers, the $p$-adic absolute value $|\cdot|_p$, the ring homomorphism $j_p : \mathbb{Q} \to \mathbb{Q}_p$ and the convention of reading rational numbers as elements of $\mathbb{Q}_p$ are those of the entry on $p$-adic numbers, and $\widehat{\mathbb{Z}}_p$ with its congruences is that of the entry on $p$-adic integers. Powers of elements of a field are those of the entry on finite products and powers in a commutative ring, and values and roots of polynomials are those of the entry on evaluation homomorphisms.

**Solvable in a field.** Let $K$ be $\mathbb{Q}$, $\mathbb{R}$, or $\mathbb{Q}_p$ for some prime $p$. We consider the following two kinds of equations. All coefficients are rational numbers, read in $K$.

- (A) For nonzero rational numbers $a$, $b$, $c$ and natural numbers $k$, $l$, $m$, the equation
  $$
  ax^k + by^l + cz^m = 0.
  $$
  It is called **solvable in $K$** if there is a triple $(x, y, z) \ne (0, 0, 0)$ of elements of $K$ satisfying it. The triple $(0, 0, 0)$ always satisfies the equation, so it is not counted.
- (B) For $f \in \mathbb{Q}[X]$, the equation $f(x) = 0$. It is called **solvable in $K$** if $f$ has a root in $K$.

The same words are used for equations written with terms moved to the other side. For example, $x^2 + y^2 = 3z^2$ is the equation in (A) with $a = b = 1$, $c = -3$.

**Locally solvable.** If an equation of kind (A) or (B) is solvable in $\mathbb{R}$ and is solvable in $\mathbb{Q}_p$ for every prime $p$, it is called **everywhere locally solvable**.

The following hold.

1. (A rational solution gives local solutions) If an equation of kind (A) or (B) is solvable in $\mathbb{Q}$, then it is everywhere locally solvable.
2. (Squares of rational numbers) Let $r$ be a rational number. There is a rational number $s$ with $r = s^2$ if and only if there is a real number $s$ with $r = s^2$ and for every prime $p$ there is $s \in \mathbb{Q}_p$ with $r = s^2$. In other words, for $f = X^2 - r$ the equation $f(x) = 0$ is solvable in $\mathbb{Q}$ if and only if it is everywhere locally solvable.

From here on, let the three exponents in the equation of kind (A) be equal. That is, $k$ is a natural number and the equation is $ax^k + by^k + cz^k = 0$.

3. (Primitive solutions in $\mathbb{Q}_p$) A triple $(x, y, z)$ of elements of $\widehat{\mathbb{Z}}_p$ satisfying this equation, at least one of which is a unit of $\widehat{\mathbb{Z}}_p$, is called a **primitive solution** of the equation in $\mathbb{Q}_p$.
   - (i) The equation is solvable in $\mathbb{Q}_p$ if and only if it has a primitive solution in $\mathbb{Q}_p$.
   - (ii) If $a$, $b$, $c$ are integers and the equation is solvable in $\mathbb{Q}_p$, then for every natural number $n$ there are integers $x$, $y$, $z$, at least one of them not divisible by $p$, with
     $$
     \begin{gathered}
     ax^k + by^k + cz^k \\
     \equiv 0 \pmod{p^n}.
     \end{gathered}
     $$
4. (Integer solutions without common factors) The equation is solvable in $\mathbb{Q}$ if and only if there are integers $x$, $y$, $z$ satisfying it such that no prime divides all three.
:::

## 직관

유리수를 계수로 갖는 방정식에 유리수해가 있는지 알고 싶다고 합시다. 유리수는 실수이기도 하고, 소수 $p$마다 $p$진수로 읽을 수도 있습니다. 그래서 유리수해가 하나 있으면 실수해도 있고 $p$진수해도 모든 $p$에서 있습니다. 거꾸로 이 가운데 한 곳에서라도 해가 없으면 유리수해도 없습니다. (1)의 쓸모는 이 대우에 있습니다.

실수해가 있는지는 부호와 크기를 보고, $p$진수해가 있는지는 $p$의 거듭제곱을 법으로 한 합동식을 봅니다. 둘 다 유리수해를 바로 찾으려 할 때보다 물음이 작습니다. 실수체와 $p$진수체 하나하나를 "국소"라 부르고 유리수체를 "대역"이라 부르는 것은 그래서 나온 말입니다. $p$진수체는 소수 하나에 관한 정보만 봅니다.

그러면 모든 곳에서 국소에서 풀리는 방정식은 유리수체에서도 풀릴까요? (2)는 $x^2 = r$에서는 그렇다고 말합니다. 실수의 제곱이라는 데서 $r$가 음수가 아님을 알고, $\mathbb{Q}_p$의 제곱이라는 데서 $r$에서 $p$의 지수가 짝수임을 압니다. 소수마다의 정보를 다 모으면 $r$가 유리수의 제곱이라는 것이 나옵니다. 하세와 민코프스키의 이름이 붙은 정리는 변수의 제곱에 계수를 곱해 더한 방정식에서도 답이 "그렇다"라고 말합니다. 그러나 모든 방정식에서 그런 것은 아닙니다.

(3)과 (4)는 해를 다루기 좋은 꼴로 고치는 방법입니다. 세 지수가 같으면 해의 세 좌표에 같은 수를 곱해도 해이므로 분모를 없애고 공통인 인수를 뺄 수 있습니다. 계수가 정수인 방정식이 $\mathbb{Q}_p$에서 풀리지 않는다는 것을 보일 때는 (3)의 (ii)를 거꾸로 씁니다. 어떤 $p^n$을 법으로 $p$의 배수가 아닌 것을 하나라도 포함하는 해가 없으면 $\mathbb{Q}_p$에서 풀리지 않습니다. 이것은 유한 번 계산해 볼 수 있는 일입니다.

## 성질의 증명

:::proof
$K$가 $\mathbb{R}$이면 $\varphi : \mathbb{Q} \to K$를 포함 함수, $K = \mathbb{Q}_p$이면 $\varphi = j_p$라 하자. 유리수를 $K$에서 읽는다는 것은 $\varphi$로 옮긴다는 뜻이다. $\varphi$는 [[ring-homomorphism|환 준동형]]이고 $1$을 $1$로 보내고 단사이다([[p-adic-numbers|p진수체]]의 (5)의 (i)).

**(1)의 증명.** $x, y, z \in \mathbb{Q}$가 $ax^k + by^l + cz^m = 0$이고 $(x, y, z) \ne (0, 0, 0)$이라 하자. 등식을 $\varphi$로 옮기면 $K$에서
$$
\begin{aligned}
&\varphi(a)\varphi(x)^k + \varphi(b)\varphi(y)^l \\
&\quad + \varphi(c)\varphi(z)^m = 0
\end{aligned}
$$
이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (9)). $\varphi$가 단사이므로 $x$, $y$, $z$ 가운데 $0$이 아닌 것의 상은 $0$이 아니다. 따라서 $(\varphi(x), \varphi(y), \varphi(z))$는 $(0, 0, 0)$이 아닌 해이다. $f \in \mathbb{Q}[X]$의 근 $x \in \mathbb{Q}$에 대해서는 [[evaluation-homomorphism|대입 준동형]]의 (5)에 의해 $\varphi(x)$가 $K$에서 읽은 $f$의 근이다.

**(2)의 증명.** $r = s^2$인 유리수 $s$가 있으면 (1)을 $f = X^2 - r$에 쓴다. 거꾸로 $r$가 실수의 제곱이고 모든 소수 $p$에 대하여 $\mathbb{Q}_p$의 원소의 제곱이라 하자. $r = 0$이면 $r = 0^2$이다. $r \ne 0$이라 하자. 실수의 제곱은 $0$ 이상이므로([[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)) $r > 0$이다. 소수 $p$에 대하여 $r = s^2$인 $s \in \mathbb{Q}_p$를 보면 $s \ne 0$이다. $r$를 $p$진수로 읽은 $j_p(r)$에서 $p$의 지수는 유리수 $r$에서 $p$의 지수와 같고([[p-adic-numbers|p진수체]]의 (5)의 (iii)), $s^2$에서 $p$의 지수는 $s$에서 $p$의 지수의 두 배이다(같은 항목의 (1)의 (ii)). 따라서 $r$에서 $p$의 지수는 짝수이다. 모든 소수에서 그러므로 [[exponent-of-a-prime-in-a-rational-number|유리수에서 소수의 지수]]의 (6)의 (ii)에 의해 $r$는 유리수의 제곱이다.

**(3)의 증명.** (i) 원시해의 좌표 가운데 하나는 가역원이고 따라서 $0$이 아니므로, 원시해가 있으면 방정식은 $\mathbb{Q}_p$에서 풀린다. 거꾸로 $(x, y, z) \ne (0, 0, 0)$이 $\mathbb{Q}_p$에서의 해라 하자. $|x|_p$, $|y|_p$, $|z|_p$ 가운데 가장 큰 것은 $0$이 아니므로 어떤 정수 $e$에 대하여 $p^e$이다([[p-adic-numbers|p진수체]]의 (3)의 (ii)). $x_1 = p^e x$, $y_1 = p^e y$, $z_1 = p^e z$라 하면 그 절댓값은 차례로 $p^{-e}|x|_p$, $p^{-e}|y|_p$, $p^{-e}|z|_p$이다. 셋은 모두 $1$ 이하이고 적어도 하나는 $1$이다. 곧 $x_1$, $y_1$, $z_1$은 $\widehat{\mathbb{Z}}_p$의 원소이고 적어도 하나는 가역원이다([[p-adic-integers|p진 정수환]]의 (2)의 (i)). 또
$$
\begin{aligned}
&ax_1^k + by_1^k + cz_1^k \\
&\quad = p^{ek}(ax^k + by^k + cz^k) = 0
\end{aligned}
$$
이므로 $(x_1, y_1, z_1)$은 원시해이다.

(ii) (i)의 원시해 $(x_1, y_1, z_1)$을 잡는다. [[p-adic-integers|p진 정수환]]의 (5)의 (i)에 의해 $x_1 \equiv x$, $y_1 \equiv y$, $z_1 \equiv z \pmod{p^n}$인 정수 $x$, $y$, $z$가 있다. $a$, $b$, $c$가 정수이므로 그 항목의 (4)의 (ii)에 의해 $ax^k + by^k + cz^k \equiv 0 \pmod{p^n}$이고, (4)의 (i)에 의해 이것은 정수의 합동이다. $x_1$이 가역원이면 $x_1 \notin p\widehat{\mathbb{Z}}_p$이고 $x_1 \equiv x \pmod p$이므로 $x \notin p\widehat{\mathbb{Z}}_p$, 곧 $p \nmid x$이다. $y_1$이나 $z_1$이 가역원일 때도 같다.

**(4)의 증명.** 셋을 모두 나누는 소수가 없는 정수해 $(x, y, z)$는 $(0, 0, 0)$이 아니다. $0$은 모든 소수로 나누어떨어지기 때문이다. 따라서 그런 해가 있으면 방정식은 $\mathbb{Q}$에서 풀린다. 거꾸로 $(x, y, z) \ne (0, 0, 0)$이 유리수해라 하자. [[rational-numbers-field|유리수체]]의 (3)에 의해 $dx$, $dy$, $dz$가 모두 정수인 자연수 $d$가 있고, 이 셋도 $(0, 0, 0)$이 아닌 해이다. 셋을 모두 나누는 자연수 전체의 집합은 $1$을 원소로 갖고, $0$이 아닌 좌표의 [[absolute-value|절댓값]] 이하이므로 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 (나)에 의해 그 가운데 가장 큰 $g$가 있다. $dx/g$, $dy/g$, $dz/g$는 정수이고 $(0, 0, 0)$이 아닌 해이다. 소수 $q$가 이 셋을 모두 나누면 $gq$가 $dx$, $dy$, $dz$를 모두 나누게 되고 $gq > g$이므로 $g$를 고른 것에 어긋난다.
:::

## 예시와 반례

:::example[x² + y² = 5z² 이 모든 곳에서 국소에서 풀리는 까닭]
$1 + 4 = 5$이므로 $(1, 2, 1)$이 유리수해입니다. (1)에 의해 소수를 하나하나 살피지 않고도 $\mathbb{R}$와 모든 $\mathbb{Q}_p$에서 풀린다는 것을 압니다. 이 해는 어느 $p$에서나 원시해이기도 합니다. 좌표 $1$이 가역원이기 때문입니다.
:::

:::example[해를 원시해로 고치기]
$x^2 + y^2 = 5z^2$의 해 $\left(\dfrac{2}{3},\ \dfrac{4}{3},\ \dfrac{2}{3}\right)$를 봅시다. $\mathbb{Q}_3$에서 세 좌표의 절댓값은 모두 $3$이므로 $3$을 곱해 원시해 $(2, 4, 2)$를 얻습니다. $\mathbb{Q}_2$에서는 절댓값이 차례로 $\dfrac{1}{2}$, $\dfrac{1}{4}$, $\dfrac{1}{2}$이므로 $2^{-1}$을 곱해 $\left(\dfrac{1}{3},\ \dfrac{2}{3},\ \dfrac{1}{3}\right)$을 얻습니다. $\dfrac{1}{3}$은 $2$진 정수환의 가역원입니다. $\mathbb{Q}$에서는 분모를 없앤 $(2, 4, 2)$를 $2$로 나누어 $(1, 2, 1)$로 고칩니다.
:::

:::counterexample[실수에서는 풀리지만 국소에서 막히는 x² = 2]
$2 = (\sqrt{2})^2$이므로 $\mathbb{R}$에서 풀립니다. $2$에서 소수 $2$의 지수는 $1$로 홀수이므로 $2$는 $\mathbb{Q}_2$의 제곱이 아닙니다. (1)에 의해 $\sqrt{2}$가 유리수가 아니라는 것이 다시 나옵니다. $\mathbb{Q}_7$에서는 $x^2 = 2$가 풀립니다([[hensel-lemma-examples|헨젤 보조정리의 예]]의 (2)). 한 소수에서 풀린다는 것만으로는 다른 소수에서 어떤지 알 수 없습니다.
:::

:::counterexample[지수는 모두 짝수이지만 실수에서 막히는 x² + 16 = 0]
$-16$에서 모든 소수의 지수는 짝수입니다. 그래도 유리수의 제곱은 아닙니다. 음수라서 $\mathbb{R}$에서 풀리지 않기 때문입니다. 지수만 보고 유리수의 제곱인지 가리려고 하면 $-16$ 같은 수를 놓칩니다. 이 방정식은 $\mathbb{Q}_5$에서는 풀립니다. $\widehat{\mathbb{Z}}_5$에 $u^2 = -1$인 $u$가 있어([[hensel-lemma-examples|헨젤 보조정리의 예]]의 (1)) $(4u)^2 = -16$입니다.
:::

:::counterexample[지수가 다른 x² + y² = z 에서 원시해의 뜻]
(3)과 (4)는 세 지수가 같을 때의 말입니다. $x^2 + y^2 - z = 0$은 지수가 $2$, $2$, $1$이고 $(2, 2, 8)$이 해이지만, 세 좌표를 $2$로 나눈 $(1, 1, 4)$는 해가 아닙니다. $1 + 1 \ne 4$입니다. 지수가 다르면 좌표마다 다른 수로 나누어야 합니다. $x$, $y$를 $2$로 나눌 때 $z$를 $4$로 나누면 해 $(1, 1, 2)$를 얻습니다.
:::

## 확인 질문

:::check[방정식 $x^2 + y^2 + z^2 = 0$에 유리수해 $(0, 0, 0)$이 있으므로 모든 곳에서 국소에서 풀린다고 할 수 있습니까?]
할 수 없습니다. (가)의 방정식이 풀린다는 말은 $(0, 0, 0)$이 아닌 해가 있다는 뜻입니다. $\mathbb{R}$에서 세 제곱의 합이 $0$이면 셋이 모두 $0$이므로, 이 방정식은 $\mathbb{R}$에서 풀리지 않고 모든 곳에서 국소에서 풀리지도 않습니다.
:::

:::check[유리수 $\dfrac{12}{25}$는 어느 $p$진수체의 제곱이 아닙니까? 지수만 보고 하나를 찾아보세요.]
$\dfrac{12}{25} = 2^2 \cdot 3 \cdot 5^{-2}$이므로 $3$의 지수가 $1$로 홀수입니다. 따라서 $\mathbb{Q}_3$의 제곱이 아닙니다. 지수가 짝수라는 것은 $\mathbb{Q}_p$의 제곱이기 위한 필요조건일 뿐이어서, $2$와 $5$와 그 밖의 소수에서 제곱인지는 지수만으로 정해지지 않습니다. 하지만 (2)를 쓰면, 유리수의 제곱이 아니라는 결론에는 소수 $3$ 하나로 충분합니다.
:::
