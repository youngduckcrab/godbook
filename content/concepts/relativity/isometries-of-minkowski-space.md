---
title: 민코프스키 공간의 등거리변환
title_en: Isometries of Minkowski Space
aliases: [푸앵카레 변환, 푸앵카레 군, 비균질 로런츠 군, Poincaré group, Poincaré transformation, inhomogeneous Lorentz group]
kind: theorem
field: relativity
msc: ["83A05", "51B20", "20H15"]
level: undergrad
summary: 모든 두 점의 차에서 민코프스키 형식의 값을 지키는 함수는 로런츠 변환 하나와 평행이동 하나의 합성이다. 선형이거나 연속이거나 전사라고 미리 가정하지 않아도 된다. 이런 함수 전체가 푸앵카레 군을 이룬다.
requires: [minkowski-form, causal-vectors, pseudo-orthonormal-basis, lorentz-group, rigid-motion-of-rn, group, normal-subgroup, group-homomorphism, internal-semidirect-product]
proof: full
sources:
  - ref: giulini-rich-structure-minkowski
    loc: "Definition 2, p.5; 2.3절, 식 (11), p.8; Theorem 1, p.8; 그 증명과 따름, p.9; 2.4절, 식 (14), p.10"
    checked: original
    note: "출처의 Theorem 1(p.8)은 내적의 값을 지키는 전사 f 가 선형이라는 것이고, p.9에서 전단사인 등거리변환이 푸앵카레 변환임을 이끈다. 이 항목은 전사를 가정하지 않는다. 표준기저의 상이 유사정규직교이므로 기저라는 것을 써서 전사가 하던 일을 대신하며, 이 증명은 출처의 것이 아니다. 출처의 등거리변환은 전단사이고 차의 제곱을 지키는 함수이다. p.8에서 Theorem 1 바로 앞의 문장은 벡터마다 제곱을 지키기만 하면 선형이라고 적는데, 이 항목의 첫째 반례처럼 선형이 아닌 것이 있으므로 이 항목은 차의 조건을 쓴다. 반례 '값이 0 인 쌍만 지키는 함수'는 (14)의 확대 변환과 같은 대상이다."
  - ref: giulini-algebraic-geometric-structures-sr
    loc: "4.1절 The Lorentz and the Galilei group, 식 (29)–(31)과 그 뒤, p.13; 부록 A.4, Proposition 20, p.55"
    checked: original
    note: "출처는 벡터와 행렬의 짝의 곱 (a, A)(a′, A′) = (a + Aa′, AA′)로 비균질 로런츠 군을 정하고 푸앵카레 군이라고도 부른다. 이 항목은 같은 곱을 행렬을 앞에 적은 짝으로 쓴다. Proposition 20 은 형식의 값을 지키는 전단사가 선형이라는 것이고, 각주에서 증명이 전사만 쓴다고 적는다."
  - ref: oblak-lorentz-celestial-sphere
    loc: "1.2.3절 Lorentz transformations, 푸앵카레 군의 정의, p.8"
    checked: original
    note: "출처는 로런츠 변환과 평행이동의 짝의 곱을 (Λ, a)·(Λ′, a′) = (ΛΛ′, a + Λa′)로 적는다. 행렬을 앞에 두는 것까지 이 항목의 (3)과 같은 꼴이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계(n = 1, χ = 0, 단위행렬)를 넣어 설명 문장 여섯과 인용 번호 하나를 고쳤다. 지휘자가 진술·증명과 예시의 행렬을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
$n$은 자연수이고, $\mathbb{R}^{1+n}$의 민코프스키 형식 $\eta$와 $q$, 표준기저 $e_0, \dots, e_n$은 [[minkowski-form|민코프스키 공간]]의 것이다. $\operatorname{O}(1, n)$은 [[lorentz-group|로런츠 군]]의 것이다.

**등거리변환.** 함수 $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$이 민코프스키 공간의 **등거리변환**(isometry)인 것은 정확히 모든 $x, y \in \mathbb{R}^{1+n}$에서
$$
q(f(x) - f(y)) = q(x - y)
$$
일 때이다. $f$가 선형이라거나 연속이라거나 단사, 전사라고는 가정하지 않는다. $q(x - y)$는 음수일 수도 있어 거리의 제곱이 아니므로, 이 조건은 거리를 보존한다는 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 조건과 다르다.

1. (등거리변환의 꼴) $f$가 등거리변환이면 모든 $x$에서
   $$
   f(x) = \Lambda x + a
   $$
   인 $\Lambda \in \operatorname{O}(1, n)$과 $a \in \mathbb{R}^{1+n}$의 짝이 꼭 하나 있고, $a = f(0)$이다. 거꾸로 이런 꼴의 함수는 모두 등거리변환이다. 따라서 등거리변환은 모두 전단사이고 연속이다.
2. (형식을 지키는 함수) 함수 $g : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$이 모든 $x$, $y$에서 $\eta(g(x), g(y)) = \eta(x, y)$이면, 모든 $x$에서 $g(x) = \Lambda x$인 $\Lambda \in \operatorname{O}(1, n)$이 꼭 하나 있다.
3. (푸앵카레 군) (1)의 함수를 $(\Lambda, a)$로 쓴다. 등거리변환 전체의 집합은 합성을 곱으로 하는 [[group|군]]이고
   $$
   \begin{aligned}
   (\Lambda, a)(\Lambda', a') &= (\Lambda\Lambda',\ \Lambda a' + a), \\
   (\Lambda, a)^{-1} &= (\Lambda^{-1},\ -\Lambda^{-1}a)
   \end{aligned}
   $$
   이다. 이 군을 **푸앵카레 군**(Poincaré group)이라 하고 그 원소를 **푸앵카레 변환**(Poincaré transformation)이라 한다.
4. (평행이동과 로런츠 변환) 평행이동 $(I_{n+1}, a)$ 전체는 푸앵카레 군의 [[normal-subgroup|정규부분군]]이고, $(\Lambda, 0)$ 전체는 $0$을 고정하는 푸앵카레 변환 전체와 같은 부분군이다. 푸앵카레 군은 이 둘의 [[internal-semidirect-product|내부 반직곱]]이고
   $$
   \begin{aligned}
   &(\Lambda, a)(I_{n+1}, b)(\Lambda, a)^{-1} \\
   &\quad = (I_{n+1}, \Lambda b)
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number. The Minkowski form $\eta$ on $\mathbb{R}^{1+n}$, $q$ and the standard basis $e_0, \dots, e_n$ are those of Minkowski space, and $\operatorname{O}(1, n)$ is the Lorentz group.

**Isometries.** A function $f : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$ is an **isometry** of Minkowski space if and only if
$$
q(f(x) - f(y)) = q(x - y)
$$
for all $x, y \in \mathbb{R}^{1+n}$. We do not assume that $f$ is linear, continuous, injective or surjective. Since $q(x - y)$ may be negative, it is not the square of a distance, and this condition differs from that of preserving distances, which defines rigid motions of $\mathbb{R}^n$.

1. (The form of an isometry) If $f$ is an isometry, there is exactly one pair of $\Lambda \in \operatorname{O}(1, n)$ and $a \in \mathbb{R}^{1+n}$ with
   $$
   f(x) = \Lambda x + a
   $$
   for all $x$, and $a = f(0)$. Conversely all functions of this form are isometries. Hence every isometry is bijective and continuous.
2. (Functions preserving the form) If a function $g : \mathbb{R}^{1+n} \to \mathbb{R}^{1+n}$ satisfies $\eta(g(x), g(y)) = \eta(x, y)$ for all $x$ and $y$, there is exactly one $\Lambda \in \operatorname{O}(1, n)$ with $g(x) = \Lambda x$ for all $x$.
3. (The Poincaré group) Write $(\Lambda, a)$ for the function in (1). The set of all isometries is a group with composition as product, and
   $$
   \begin{aligned}
   (\Lambda, a)(\Lambda', a') &= (\Lambda\Lambda',\ \Lambda a' + a), \\
   (\Lambda, a)^{-1} &= (\Lambda^{-1},\ -\Lambda^{-1}a).
   \end{aligned}
   $$
   This group is called the **Poincaré group** and its elements are called **Poincaré transformations**.
4. (Translations and Lorentz transformations) The translations $(I_{n+1}, a)$ form a normal subgroup of the Poincaré group, and the $(\Lambda, 0)$ form a subgroup, which consists of all Poincaré transformations fixing $0$. The Poincaré group is the internal semidirect product of the two, and
   $$
   \begin{aligned}
   &(\Lambda, a)(I_{n+1}, b)(\Lambda, a)^{-1} \\
   &\quad = (I_{n+1}, \Lambda b).
   \end{aligned}
   $$
:::

## 직관

시공간의 원점은 우리가 고른 것입니다. 원점을 옮겨도 두 점의 차는 그대로이므로, 시공간의 점을 다룰 때 뜻이 있는 것은 $q(x)$가 아니라 차의 값 $q(x - y)$입니다. 이 값을 모두 지키는 함수가 등거리변환입니다.

유클리드 공간에서는 거리를 지키는 함수가 직교행렬과 평행이동의 합성이었습니다. 여기서도 결론은 같습니다. 그런데 $q$는 거리가 아닙니다. 서로 다른 두 점에서도 $q(x - y) = 0$일 수 있으므로, 등거리변환이 단사인지조차 정의에서 바로 보이지 않습니다. 그래도 값 전체를 한꺼번에 지키면 선형이 아닌 것이 끼어들 틈이 없습니다.

까닭은 좌표에 있습니다. 벡터 하나의 좌표는 기준이 되는 $n + 1$개의 벡터와의 $\eta$ 값으로 모두 정해집니다. 기준 벡터들이 어디로 갔는지 알고 $\eta$ 값이 지켜진다는 것을 알면, 나머지 벡터가 갈 자리는 하나뿐입니다.

## 증명

:::idea
$g(x) = f(x) - f(0)$은 $\eta$의 값을 지킨다. $g(e_0), \dots, g(e_n)$은 유사정규직교이므로 저절로 기저이고, 이것과의 $\eta$ 값이 $g(x)$를 정한다. 전사를 가정하지 않아도 되는 까닭은 이 열이 저절로 기저라는 데 있다.
:::

:::hint
$q(x - y) = q(x) - 2\eta(x, y) + q(y)$에서 $\eta$를 $q$로 나타내 보십시오.
:::

:::hint
$\Lambda e_\mu = g(e_\mu)$인 $\Lambda$를 잡고 $\eta(g(x) - \Lambda x,\ g(e_\mu))$를 계산해 보십시오.
:::

:::proof
**(2)의 증명.** 모든 $\mu$, $\nu$에서 $\eta(g(e_\mu), g(e_\nu)) = \eta(e_\mu, e_\nu)$이므로 $g(e_0), \dots, g(e_n)$은 [[pseudo-orthonormal-basis|유사정규직교 기저]]이다. [[lorentz-group|로런츠 군]]의 (5)에 의해 모든 $\mu$에서 $\Lambda e_\mu = g(e_\mu)$인 $\Lambda \in \operatorname{O}(1, n)$이 있다. $x \in \mathbb{R}^{1+n}$이면 모든 $\mu$에서
$$
\begin{aligned}
&\eta(g(x) - \Lambda x,\ g(e_\mu)) \\
&= \eta(g(x), g(e_\mu)) - \eta(\Lambda x, \Lambda e_\mu) \\
&= \eta(x, e_\mu) - \eta(x, e_\mu) = 0
\end{aligned}
$$
이다. 유사정규직교 기저의 (1)에 의해 $g(e_0), \dots, g(e_n)$은 $\mathbb{R}^{1+n}$의 기저이므로 $g(x) - \Lambda x$는 모든 벡터와의 $\eta$ 값이 $0$이고, [[minkowski-form|민코프스키 공간]]의 (2)에 의해 $g(x) = \Lambda x$이다. 행렬은 모든 $x$에서의 값 $\Lambda x$로 정해지므로 $\Lambda$는 하나뿐이다.

**(1)의 증명.** $f$가 등거리변환이라 하고 $g(x) = f(x) - f(0)$으로 둔다. 정의에서 $y = 0$으로 두면 $q(g(x)) = q(x)$이고, $g(x) - g(y) = f(x) - f(y)$이므로 $q(g(x) - g(y)) = q(x - y)$이다. 민코프스키 공간의 (3)에 의해
$$
\begin{aligned}
&2\eta(g(x), g(y)) \\
&= q(g(x)) + q(g(y)) - q(g(x) - g(y)) \\
&= q(x) + q(y) - q(x - y) \\
&= 2\eta(x, y)
\end{aligned}
$$
이다. (2)에 의해 $g(x) = \Lambda x$인 $\Lambda \in \operatorname{O}(1, n)$이 있고, $a = f(0)$으로 두면 $f(x) = \Lambda x + a$이다. $f(x) = \Lambda' x + a'$이기도 하면 $x = 0$에서 $a' = a$이고, 따라서 모든 $x$에서 $\Lambda' x = \Lambda x$이므로 $\Lambda' = \Lambda$이다.

거꾸로 $f(x) = \Lambda x + a$이면 $f(x) - f(y) = \Lambda(x - y)$이므로 로런츠 군의 (1)에 의해 $q(f(x) - f(y)) = q(x - y)$이다. $\Lambda$가 가역이므로 이 함수는 $y$를 $\Lambda^{-1}(y - a)$로 보내는 역함수가 있는 전단사이다. 성분이 모두 일차식이므로 연속이다.

**(3)의 증명.** $\Lambda(\Lambda' x + a') + a = \Lambda\Lambda' x + (\Lambda a' + a)$이므로 등거리변환의 합성은 등거리변환이고 첫 식이 성립한다. $(I_{n+1}, 0)$은 항등함수이고, 첫 식에 $(\Lambda^{-1}, -\Lambda^{-1}a)$를 넣으면 양쪽에서 곱한 것이 모두 $(I_{n+1}, 0)$이다. 합성은 결합법칙을 만족하므로 군이다.

**(4)의 증명.** $(\Lambda, a)$를 $\Lambda$로 보내는 함수는 (3)의 첫 식에 의해 $\operatorname{O}(1, n)$으로 가는 [[group-homomorphism|군 준동형]]이고, 평행이동 전체는 그 핵이므로 정규부분군이다. $(\Lambda, a)$가 $0$을 고정하는 것은 정확히 $a = 0$일 때이고, $(\Lambda, 0)$ 전체는 (3)에 의해 부분군이다. 두 부분군에 함께 드는 것은 $(I_{n+1}, 0)$뿐이고 $(\Lambda, a) = (I_{n+1}, a)(\Lambda, 0)$이므로 내부 반직곱이다. 마지막 식은 (3)으로 계산하면
$$
\begin{aligned}
&(\Lambda, a)(I_{n+1}, b)(\Lambda^{-1}, -\Lambda^{-1}a) \\
&= (\Lambda,\ \Lambda b + a)(\Lambda^{-1}, -\Lambda^{-1}a) \\
&= (I_{n+1},\ -a + \Lambda b + a)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[원점이 아닌 점을 고정하는 부스트]
$n = 1$이고 $\Lambda = L(\ln 2, (1)) = \frac{1}{4}\begin{pmatrix} 5 & 3 \\ 3 & 5 \end{pmatrix}$, $c = (4, 0)$이라 합시다. $f(x) = \Lambda(x - c) + c$는 $c$를 고정하는 등거리변환입니다. $\Lambda c = (5, 3)$이므로 $f = (\Lambda, (-1, -3))$입니다. $x = (0, 0)$과 $y = (4, 4)$에서 $q(x - y) = 0$이고, $f(x) = (-1, -3)$, $f(y) = (7, 5)$의 차 $(8, 8)$에서도 $q$의 값이 $0$입니다.
:::

:::counterexample[벡터마다 q 의 값을 지키는 것으로는 모자란다]
$x_0 \ge 0$이면 $f(x) = x$, $x_0 < 0$이면 $f(x) = -x$로 정합시다. 모든 $x$에서 $q(f(x)) = q(x)$이고 $f(0) = 0$이지만, $f(-e_0) = e_0 = f(e_0)$이므로 $f$는 단사도 아니고 선형도 아닙니다. 차에서는 $q(e_0 - (-e_0)) = -4$인데 $q(f(e_0) - f(-e_0)) = 0$입니다. 정의에 두 점의 차가 들어간 까닭이 이것입니다.
:::

:::counterexample[값이 0 인 쌍만 지키는 함수]
$f(x) = 2x$는 $q(x - y) = 0$이면 $q(f(x) - f(y)) = 0$이지만 등거리변환이 아닙니다. $q(2x - 2y) = 4q(x - y)$이므로 값이 $0$이 아닌 쌍에서는 값이 바뀝니다.
:::

:::counterexample[일부 점에서만 정한 함수는 이 꼴이 아닐 수 있다]
$n = 2$이고 $f(0, s, 0) = (s^2, s, s^2)$이라 합시다. 직선 $\{(0, s, 0) : s \in \mathbb{R}\}$ 위에서만 정한 함수입니다. 두 점의 차에서
$$
\begin{aligned}
&q(f(0, s, 0) - f(0, t, 0)) \\
&= -(s^2 - t^2)^2 + (s - t)^2 \\
&\qquad + (s^2 - t^2)^2 \\
&= (s - t)^2
\end{aligned}
$$
이므로 $q$의 값이 모두 지켜집니다. 그러나 $f$의 상은 포물선이어서 $f(x) = \Lambda x + a$ 꼴의 함수를 이 직선으로 제한한 것이 아닙니다. [[causal-vectors|빛꼴]] 벡터 $(1, 0, 1)$의 방향으로 어긋나는 것은 $q$가 알아채지 못하기 때문입니다. 정의역이 $\mathbb{R}^{1+n}$ 전체라는 것이 (1)에서 꼭 필요합니다.
:::

## 확인 질문

:::check[두 등거리변환이 $0, e_0, \dots, e_n$에서 같은 값을 가지면 같은 함수인가?]
그렇습니다. $0$에서의 값이 같으면 $a$가 같고, $e_\mu$에서의 값에서 $a$를 빼면 $\Lambda$의 열이 나오므로 $\Lambda$도 같습니다.
:::

:::check[푸앵카레 군은 아벨군인가?]
아닙니다. (4)에서 $b = e_0$이고 $\Lambda = J$이면 $(J, 0)(I_{n+1}, e_0)(J, 0)^{-1} = (I_{n+1}, -e_0)$입니다. 곧 시간을 뒤집는 것과 시간을 따라 옮기는 것은 순서를 바꿀 수 없습니다.
:::
