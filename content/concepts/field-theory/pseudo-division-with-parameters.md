---
title: 매개변수가 있는 나머지
title_en: Pseudo-Division with Parameters
aliases: [pseudo-division, pseudo-remainder, 유사 나눗셈, 유사 나머지, 최고차계수의 거듭제곱을 곱한 나머지]
kind: theorem
field: field-theory
msc: ["12E05", "13P05"]
level: undergrad
summary: "정역 위의 다항식 f 에 g 의 최고차계수 c 의 거듭제곱을 충분히 곱하면 나눗셈을 정역 안에서 할 수 있고, 몫과 나머지는 하나로 정해진다. 계수가 여러 변수의 정수 계수 다항식일 때 변수에 체의 원소를 넣으면, c 의 값이 0 이 아닌 곳에서는 이 나머지가 체 위의 나머지의 상수배가 된다. 그래서 g 의 근에서 f 의 값과 두 다항식의 나누어떨어짐을 나머지의 계수로 읽는다."
requires: [mathematical-induction, prime-number, well-ordering-principle, power-in-a-group, ring, ring-basic-properties, ring-homomorphism, integral-domain, field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, division-algorithm-for-polynomials, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables]
proof: full
sources:
  - ref: cohen-mahboubi-real-closed-fields
    loc: "2.2.3절의 Definition 1 과 그 뒤 문단 pp.9–10, Lemma divp_spec p.10; 5.2절 Definition 3 과 그 앞 문단 p.23"
    checked: original
    note: "Definition 1 은 정역 R 위의 p, q 에 대하여, R[X] 안에서 나눗셈이 되게 하는 0 이 아닌 α 를 p 에 곱해 q 로 나누는 것을 pseudo-division 이라 한다. 그 뒤 문단은 α 를 q 의 최고차계수의 충분히 큰 거듭제곱으로 잡을 수 있다고 적는다. (1)은 그 지수가 얼마면 되는지를 밝히고 몫과 나머지가 하나뿐임을 더한 것이다. Definition 1 앞의 문단은 2X² + 3 을 2X + 1 로 나누는 예를 든다. '2Y + 1 로 나누기'와 같은 종류의 예이다. 출처의 α 는 짝수 거듭제곱으로 한정되지 않는다. 이 항목이 (3)에서 짝수 지수를 따로 적는 것은 순서체에서 부호를 바꾸지 않으려는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항식환 $R[Y]$, 계수, 상수 다항식과 읽는 약속, 나누어떨어짐은 [[polynomial-ring|다항식환]]의 것이고 부정원의 글자만 $Y$로 쓴다. 차수와 최고차계수는 [[degree-of-a-polynomial|다항식의 차수]], 거듭제곱 $a^n$은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]], 대입한 값과 근과 계수를 옮긴 다항식은 [[evaluation-homomorphism|대입 준동형]]의 것이다.

1. (거듭제곱을 곱한 나눗셈) $D$가 [[integral-domain|정역]]이고 $f, g \in D[Y]$, $g \ne 0$이며 $e = \deg g$, $c$가 $g$의 최고차계수라 하자. $n$이 $0$ 이상인 정수이고 "$f = 0$이거나 $\deg f < e + n$"이라 하자. 그러면
   $$
   \begin{aligned}
   &c^n f = u g + r, \\
   &r = 0 \text{이거나 } \deg r < e
   \end{aligned}
   $$
   인 $u, r \in D[Y]$가 정확히 한 쌍 있다. 이 $r$을 $f$를 $g$로 나눈, **$c^n$을 곱한 나머지**(pseudo-remainder)라 한다. $e = 0$이면 $r = 0$이다. $f = 0$이거나 $\deg f < e$이면 $r = c^n f$이다.

(2)–(4)에서 $m$은 $0$ 이상인 정수이고 $A = \mathbb{Z}[X_1, \dots, X_m]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이며, $F$는 [[field|체]]이고 $a = (a_1, \dots, a_m) \in F^m$이다. 정수 $k$를 $F$의 원소 $k \cdot 1$로 보내는 함수 $\lambda : \mathbb{Z} \to F$는 $1$을 $1$로 보내는 환 준동형이다. $h \in A$에 대하여 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4)의 값 $h^{\lambda}(a) \in F$를 $h(a)$로 쓴다. $f \in A[Y]$의 계수 $h$를 모두 $h(a)$로 바꾼 $F[Y]$의 원소를 $f(a, Y)$로 쓰고, $y \in F$를 대입한 그 값을 $f(a, y)$로 쓴다. $F$의 표수는 무엇이어도 된다.

2. (값을 넣은 나눗셈) $D = A$이고 $f$, $g$, $e$, $c$, $n$, $u$, $r$이 (1)의 것이며 $c(a) \ne 0$이라 하자. 그러면 $g(a, Y)$는 차수가 $e$이고 최고차계수가 $c(a)$이며, $F[Y]$에서
   $$
   \begin{aligned}
   &c(a)^n f(a, Y) \\
   &\quad = u(a, Y)\, g(a, Y) + r(a, Y)
   \end{aligned}
   $$
   이다. $r(a, Y)$는 $0$이거나 차수가 $e$보다 작고, $f(a, Y)$를 $g(a, Y)$로 나눈 나머지에 $c(a)^n$을 곱한 것이다. 따라서 $F[Y]$에서 $g(a, Y)$가 $f(a, Y)$를 나누는 것은 정확히 $r$의 모든 계수 $h \in A$에서 $h(a) = 0$일 때이다.
3. (근에서의 값) (2)의 가정에 더해 $y \in F$가 $g(a, Y)$의 근이라 하자. 그러면
   $$
   c(a)^n f(a, y) = r(a, y)
   $$
   이다. 따라서 $f(a, y) = 0$인 것은 정확히 $r(a, y) = 0$일 때이다. $n = 2k$가 짝수이면 $c(a)^n$은 $0$이 아닌 원소 $c(a)^k$의 제곱이다. $2k \ge n$인 정수 $k$는 언제나 있으므로 (1)에서 $n$은 짝수로 잡을 수 있다.
4. (앞쪽 계수가 $0$이 되는 곳) $f \in A[Y]$이고 $N$이 $0$ 이상인 정수이며, $j > N$인 모든 $j$에서 $f$의 $j$차 계수가 $0$이라 하자. $f$의 $j$차 계수를 $c_j$로 쓰고 $f_{\le j} = \sum_{i=0}^{j} c_i Y^i$로 둔다. 다음 가운데 정확히 하나가 성립한다.
   - (i) $0 \le i \le N$인 모든 $i$에서 $c_i(a) = 0$이고 $f(a, Y) = 0$이다.
   - (ii) $c_j(a) \ne 0$이고 $j < i \le N$인 모든 $i$에서 $c_i(a) = 0$인 $j \in \{0, \dots, N\}$이 정확히 하나 있다. 이때 $f(a, Y) = f_{\le j}(a, Y)$이고, 이 다항식의 차수는 $j$, 최고차계수는 $c_j(a)$이다.
:::

:::english
The polynomial ring $R[Y]$, coefficients, constant polynomials and divisibility are those of the entry on polynomial rings, with the indeterminate written $Y$. Degree, leading coefficient, powers, values and coefficient maps are those of the corresponding entries.

1. (Division after multiplying by a power) Let $D$ be an integral domain, $f, g \in D[Y]$ with $g \ne 0$, $e = \deg g$, and let $c$ be the leading coefficient of $g$. Let $n$ be a nonnegative integer such that $f = 0$ or $\deg f < e + n$. Then there is exactly one pair $u, r \in D[Y]$ with
   $$
   \begin{aligned}
   &c^n f = u g + r, \\
   &r = 0 \text{ or } \deg r < e.
   \end{aligned}
   $$
   This $r$ is called the **pseudo-remainder** of $f$ on division by $g$ with factor $c^n$. If $e = 0$, then $r = 0$. If $f = 0$ or $\deg f < e$, then $r = c^n f$.

In (2)–(4), $m$ is a nonnegative integer, $A = \mathbb{Z}[X_1, \dots, X_m]$, $F$ is a field and $a = (a_1, \dots, a_m) \in F^m$. The map $\lambda : \mathbb{Z} \to F$ sending $k$ to $k \cdot 1$ is a ring homomorphism with $\lambda(1) = 1$. For $h \in A$ write $h(a)$ for the value $h^{\lambda}(a) \in F$. For $f \in A[Y]$, let $f(a, Y) \in F[Y]$ be the polynomial obtained by replacing every coefficient $h$ by $h(a)$, and for $y \in F$ let $f(a, y)$ be its value at $y$. The characteristic of $F$ is arbitrary.

2. (Division after substitution) Let $D = A$, let $f$, $g$, $e$, $c$, $n$, $u$, $r$ be as in (1), and suppose $c(a) \ne 0$. Then $g(a, Y)$ has degree $e$ and leading coefficient $c(a)$, and in $F[Y]$
   $$
   \begin{aligned}
   &c(a)^n f(a, Y) \\
   &\quad = u(a, Y)\, g(a, Y) + r(a, Y).
   \end{aligned}
   $$
   The polynomial $r(a, Y)$ is $0$ or of degree less than $e$, and it is $c(a)^n$ times the remainder of $f(a, Y)$ on division by $g(a, Y)$. Hence $g(a, Y)$ divides $f(a, Y)$ in $F[Y]$ if and only if $h(a) = 0$ for every coefficient $h \in A$ of $r$.
3. (Values at roots) In addition to the assumptions of (2), let $y \in F$ be a root of $g(a, Y)$. Then
   $$
   c(a)^n f(a, y) = r(a, y).
   $$
   Hence $f(a, y) = 0$ if and only if $r(a, y) = 0$. If $n = 2k$ is even, then $c(a)^n$ is the square of the nonzero element $c(a)^k$. Since there is always an integer $k$ with $2k \ge n$, the exponent in (1) can be chosen even.
4. (Where top coefficients vanish) Let $f \in A[Y]$ and let $N$ be a nonnegative integer such that the coefficient of degree $j$ of $f$ is $0$ for all $j > N$. Write $c_j$ for the coefficient of degree $j$ of $f$ and put $f_{\le j} = \sum_{i=0}^{j} c_i Y^i$. Exactly one of the following holds.
   - (i) $c_i(a) = 0$ for all $i$ with $0 \le i \le N$, and $f(a, Y) = 0$.
   - (ii) There is exactly one $j \in \{0, \dots, N\}$ such that $c_j(a) \ne 0$ and $c_i(a) = 0$ for all $i$ with $j < i \le N$. In this case $f(a, Y) = f_{\le j}(a, Y)$, and this polynomial has degree $j$ and leading coefficient $c_j(a)$.
:::

## 직관

체 위에서 $f$를 $g$로 나눌 때는 단계마다 $g$의 최고차계수 $c$로 나눕니다. 계수가 정수이거나 $X_1, \dots, X_m$의 다항식이면 $c$로 나눌 수 없을 때가 많습니다. 그래서 나누는 대신 단계마다 $f$에 $c$를 한 번씩 곱합니다. $c f$의 최고차항은 $g$에 알맞은 항을 곱한 것의 최고차항과 같으므로 지울 수 있습니다. 차수가 한 단계에 적어도 하나씩 줄기 때문에 $n$번이면 충분합니다.

이렇게 해 두면 나눗셈을 한 번만 하면 됩니다. 계수에 $a_1, \dots, a_m$을 넣기 전에 $A[Y]$에서 미리 나누어 놓고, 나중에 어느 체의 어떤 원소를 넣더라도 같은 $r$을 씁니다. 다만 $c(a) = 0$인 곳에서는 $g(a, Y)$의 차수가 줄기 때문에 (2)와 (3)이 말하는 것이 없습니다. (4)는 그런 곳에서 어느 계수가 진짜 최고차계수인지를 정합니다. 앞쪽 계수부터 차례로 $0$인지 묻는 것이고, 물을 것은 유한 개뿐입니다.

$g(a, Y)$의 근 $y$에서는 $u(a, Y)g(a, Y)$가 사라지므로 $f$의 값이 차수가 더 낮은 $r$의 값으로 바뀝니다. 곱해진 $c(a)^n$은 $n$이 짝수이면 $0$이 아닌 제곱입니다. 순서가 있는 체에서 그런 수는 양수이므로, 이때 $f$와 $r$의 값은 부호까지 같습니다.

## 증명

:::idea
(1)의 존재는 $n$에 대한 귀납법이다. $cf$에서 $g$의 배수를 빼서 가장 높은 항을 지우면 지수가 하나 작은 경우가 된다. (2)와 (3)은 (1)의 등식에 계수를 옮기는 환 준동형을 쓴 것이다.
:::

:::hint
$f$의 $e + n$차 계수가 $b$이고 그보다 높은 계수가 모두 $0$이면, $cf - bY^n g$의 $e + n$차 계수는 $cb - bc = 0$입니다.
:::

:::hint
유일성은 두 식을 빼면 $(u - u')g = r' - r$이라는 데서 나옵니다. $u \ne u'$이면 왼쪽의 차수는 얼마 이상일까요?
:::

:::proof
**쓰는 사실.** "차수의 (n)"은 [[degree-of-a-polynomial|다항식의 차수]]의 (n), "대입의 (n)"은 [[evaluation-homomorphism|대입 준동형]]의 (n), "여러 변수의 (n)"은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (n), "나눗셈의 (n)"은 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (n)이다. 거듭제곱의 계산은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6), 정역에서 $a \ne 0$이면 $a^n \ne 0$이라는 것은 그 (7)이다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 것을 쓴다.

**1의 증명.** *존재.* 다음 명제 $E(n)$을 $n$에 대한 [[mathematical-induction|수학적 귀납법]]으로 증명한다: "$f \in D[Y]$가 $0$이거나 $\deg f < e + n$이면 (1)의 등식과 조건을 만족하는 $u, r \in D[Y]$가 있다."

$n = 0$이면 $u = 0$, $r = f$로 둔다. $c^0 = 1$이므로 등식이 성립하고, $f = 0$이거나 $\deg f < e$이다.

$E(n)$이 참이라 하고, $f$가 $0$이거나 $\deg f < e + n + 1$이라 하자. $b = \operatorname{coef}_{e+n}(f)$, $f_1 = c f - b Y^n g$로 둔다. $k > e + n$이면 $\operatorname{coef}_k(f) = 0$이고(차수의 (1)), 다항식환의 (4)의 (ii)에 의해 $\operatorname{coef}_k(Y^n g) = \operatorname{coef}_{k-n}(g) = 0$이므로 $\operatorname{coef}_k(f_1) = 0$이다. 또 $\operatorname{coef}_{e+n}(f_1) = cb - b\operatorname{coef}_e(g) = cb - bc = 0$이다. 차수의 (1)에 의해 $f_1 = 0$이거나 $\deg f_1 < e + n$이다. $E(n)$에 의해 $c^n f_1 = u_1 g + r$이고 $r = 0$이거나 $\deg r < e$인 $u_1, r \in D[Y]$가 있다. 그러면
$$
\begin{aligned}
c^{n+1} f &= c^n f_1 + c^n b Y^n g \\
&= (u_1 + c^n b Y^n)\, g + r
\end{aligned}
$$
이므로 $u = u_1 + c^n b Y^n$과 이 $r$이 조건을 만족한다. 따라서 $E(n + 1)$도 참이다.

*유일성.* $ug + r = u'g + r'$이고 $r$, $r'$이 각각 $0$이거나 차수가 $e$보다 작다고 하자. $(u - u')g = r' - r$이다. $u \ne u'$이면 차수의 (6)에 의해 왼쪽은 $0$이 아니고 차수가 $e$ 이상이다. 그런데 $r'$과 $r$의 $e$차 이상의 계수는 모두 $0$이므로 $r' - r$의 $e$차 이상의 계수도 모두 $0$이다. 모순이므로 $u = u'$이고, 따라서 $r = r'$이다.

*특별한 경우.* $e = 0$이면 $\deg r < 0$인 $r$은 없으므로 $r = 0$이다. $f = 0$이거나 $\deg f < e$이면, $c^n f$는 $0$이거나 차수가 $e$보다 작으므로(상수배는 높은 계수를 $0$이 아니게 만들지 않는다) $u = 0$, $r = c^n f$가 조건을 만족하고, 유일성에 의해 이것이 그 쌍이다.

**(2)–(4)의 표기에 대하여.** 정수 $k$, $l$에 대하여 [[power-in-a-group|군의 거듭제곱]]의 정수배의 법칙에 의해 $(k + l) \cdot 1 = k \cdot 1 + l \cdot 1$이고, [[ring-basic-properties|환의 기본 성질]]의 (5), (6)에 의해 $(k \cdot 1)(l \cdot 1) = (kl) \cdot 1$이다. 그래서 $\lambda$는 $\lambda(1) = 1$인 [[ring-homomorphism|환 준동형]]이다. 여러 변수의 (4)에 의해 $h$에 $h(a)$를 대응시키는 함수 $\varphi_a : A \to F$는 $1$을 $1$로 보내는 환 준동형이고, $f(a, Y)$는 그 계수 사상에 의한 $f^{\varphi_a}$이다. 대입의 (3)에 의해 $f$에 $f(a, Y)$를 대응시키는 함수 $A[Y] \to F[Y]$는 $1$을 $1$로 보내는 환 준동형이고 상수 다항식 $h$를 상수 다항식 $h(a)$로 보낸다. $A$가 정역이라는 것은 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (1)이다.

**2의 증명.** $c(a) \ne 0$이므로 대입의 (3)의 (i)에 의해 $g(a, Y)$는 $0$이 아니고 차수가 $e$, 최고차계수가 $c(a)$이다. (1)의 등식의 양쪽을 환 준동형 $A[Y] \to F[Y]$로 옮기면 진술의 등식이 된다. $r$의 $e$차 이상의 계수가 모두 $0$이므로 $r(a, Y)$의 $e$차 이상의 계수도 모두 $0$이고, $r(a, Y)$는 $0$이거나 차수가 $e$보다 작다.

$f(a, Y) = q\, g(a, Y) + s$를 나눗셈의 (2)의 나눗셈이라 하자. $c(a)^n f(a, Y) = c(a)^n q\, g(a, Y) + c(a)^n s$이고 $c(a)^n s$는 $0$이거나 차수가 $e$보다 작다. $c(a)^n f(a, Y)$를 $g(a, Y)$로 나눈 나머지는 하나뿐이므로 $r(a, Y) = c(a)^n s$이다.

$c(a)^n \ne 0$이므로 $r(a, Y) = 0$인 것은 정확히 $s = 0$일 때이고, 나눗셈의 (3)에 의해 이것은 $g(a, Y)$가 $f(a, Y)$를 나눈다는 것과 같다. $r(a, Y) = 0$은 $r$의 모든 계수 $h$에서 $h(a) = 0$이라는 뜻이다.

**3의 증명.** (2)의 등식에 $y$를 대입하면(대입의 (2)) $g(a, y) = 0$이므로 $c(a)^n f(a, y) = r(a, y)$이다. $F$는 정역이고([[field|가역원과 체]]의 (3)) $c(a)^n \ne 0$이므로 한쪽이 $0$인 것은 정확히 다른 쪽이 $0$일 때이다. $n = 2k$이면 $c(a)^n = (c(a)^k)^2$이고 $c(a)^k \ne 0$이다. $n$이 (1)의 조건을 만족하면 $n$보다 큰 정수도 만족하고, 예를 들어 $2n \ge n$은 짝수이다.

**4의 증명.** $\{i \in \{0, \dots, N\} : c_i(a) \ne 0\}$이 공집합이면 (i)이 성립한다. $f(a, Y)$의 계수는 $c_i(a)$들과 $0$뿐이기 때문이다. 공집합이 아니면 정렬 원리에 의해 최대 원소 $j$가 있고, (ii)의 $j$는 바로 이 최대 원소이므로 하나뿐이다. 이때 $i > j$이면 $f(a, Y)$의 $i$차 계수는 $0$이고 $i \le j$이면 $c_i(a)$이므로 $f(a, Y) = f_{\le j}(a, Y)$이며, 차수의 (1)에 의해 차수가 $j$이고 최고차계수가 $c_j(a)$이다. 두 경우는 함께 성립하지 않는다.
:::

## 예시와 반례

:::example[이차식을 도함수로 나누기]
$m = 3$이고 $A = \mathbb{Z}[X_1, X_2, X_3]$, $f = X_1 Y^2 + X_2 Y + X_3$, $g = 2X_1 Y + X_2$라 합시다. $e = 1$, $c = 2X_1$이고 $\deg f = 2 < 1 + 2$이므로 $n = 2$로 둘 수 있습니다. 셈하면
$$
\begin{aligned}
&(2X_1)^2 f \\
&\quad = (2X_1^2 Y + X_1 X_2)\, g + r, \\
&r = 4X_1^2 X_3 - X_1 X_2^2
\end{aligned}
$$
입니다. $F = \mathbb{R}$이고 $a_1 \ne 0$이면 $g(a, Y)$의 근은 $y = -a_2/(2a_1)$ 하나이고, (3)에 의해 $4a_1^2 f(a, y) = -a_1(a_2^2 - 4a_1a_3)$입니다. 이차함수의 꼭짓점에서의 값이 나옵니다.

표수가 $2$인 체에서는 $c(a) = 2a_1 = 0$이므로 (2)와 (3)을 쓸 수 없습니다. 그때는 (4)를 $g$에 씁니다. $a_2 \ne 0$이면 $g(a, Y)$는 $0$이 아닌 상수이고, $a_2 = 0$이면 영다항식입니다.
:::

:::example[2Y + 1 로 나누기]
$D = \mathbb{Z}$, $f = Y^2 + 1$, $g = 2Y + 1$이라 합시다. $n = 2$이면 $4f = (2Y - 1)(2Y + 1) + 5$이므로 $r = 5$입니다. $n = 1$은 조건 $\deg f < 1 + n$을 만족하지 않습니다. 실제로 $2f = ug + r$이고 $r$이 상수인 $u \in \mathbb{Z}[Y]$는 없습니다. $u$의 최고차항은 $Y$여야 하고, $2f - Yg = -Y + 2$에서 $-Y$를 $2Y + 1$의 정수 계수 배수로 지울 수 없기 때문입니다.
:::

:::counterexample[c(a) = 0 인 곳에서의 나머지]
$m = 1$, $f = Y$, $g = X_1 Y + 1$이라 합시다. $n = 1$로 두면 $X_1 Y = 1 \cdot g + (-1)$이므로 $r = -1$입니다. $a_1 = 0$이면 $g(a, Y) = 1$이고, 이것은 $f(a, Y) = Y$를 나눕니다. 그런데 $r(a, Y) = -1$은 $0$이 아닙니다. (2)의 마지막 문장에서 $c(a) \ne 0$이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[g 의 최고차계수가 1 이면 n 을 0 으로 두어도 되나요?]
(1)의 조건 "$f = 0$이거나 $\deg f < e + n$"은 만족하지 않을 수 있지만, $c = 1$이면 $c^n = 1$이므로 조건을 만족하는 어느 $n$의 등식이든 $f = ug + r$입니다. 충분히 큰 $n$으로 (1)을 쓰면 보통의 나눗셈이 나옵니다. 이것은 [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)과 같습니다. 그래서 $c = 1$일 때는 $n$을 따질 필요가 없습니다.
:::

:::check[지수 n 을 n + 1 로 바꾸면 나머지는 어떻게 바뀌나요?]
$c$배가 됩니다. $c^n f = ug + r$의 양쪽에 $c$를 곱하면 $c^{n+1} f = (cu)g + cr$이고, $cr$도 $0$이거나 차수가 $e$보다 작으므로 유일성에 의해 $cr$이 $c^{n+1}$을 곱한 나머지입니다. (2)에서 $c(a) \ne 0$인 곳만 보면, 두 나머지는 같은 곳에서 $0$이 됩니다.
:::
