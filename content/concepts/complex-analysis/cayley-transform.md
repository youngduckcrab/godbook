---
title: 케일리 변환
title_en: Cayley Transform
aliases: [케일리 사상, Cayley map, Cayley transform, 상반평면과 단위 원판의 대응]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "케일리 변환은 허수단위를 뺀 것을 허수단위를 더한 것으로 나누는 함수이고, 상반평면을 단위 원판으로 옮기는 쌍정칙 함수이다. 실수축에 무한원점을 더한 집합은 단위원으로 간다. 허수단위 대신 상반평면의 아무 점을 써도 그 점을 원판의 중심으로 보내는 쌍정칙 함수를 얻는다."
requires: [upper-half-plane, right-half-plane, biholomorphic-function, moebius-transformation, extended-complex-plane, unit-circle-parametrization, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, elementary-biholomorphic-maps, complex-triangle-inequality]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "1.4절 Linear fractional transformations 의 Example 1.4.1, Exercise 1.4.6 (p.24); 2.2.3 소절 (p.35)"
    checked: original
    note: "출처는 (z − i)/(z + i) 를 'Cayley map' 이라 하고, z 가 상반평면에 있을 때 |z + i| > |z − i| 라는 것으로 단위 원판에 든다고 설명한다. z 가 단위 원판으로 가는 것이 정확히 그 부등식이 성립할 때라고 적으므로 거꾸로의 방향도 함께 들어 있다. Exercise 1.4.6 은 이 함수의 역함수를 구하게 하고, 그 답이 (3)의 역함수이다. p.35 는 이 함수를 쌍정칙 함수의 예로 든다. 이 항목의 (2)는 두 절댓값의 차를 식으로 적은 것이다."
  - ref: beck-first-course-complex-analysis
    loc: "연습문제 source/exercises-chap3.ptx:326–353; Möbius Transformations 절, source/sec_mobius.ptx:239–265(예)"
    checked: original
    note: "출처의 물음 하나는 제1사분면이 (z − i)/(z + i) 로 어디로 가는지이고(:339–345), 확인 질문 '제1사분면은 어디로 갑니까?'와 같은 물음이다. 첫 물음(:332–338)은 단위 원판의 (iz − i)/(z + 1) 에 의한 상을 묻는데, 이 함수는 (5)의 (s − 1)/(s + 1) 꼴에 i 를 곱한 것이다. 예 :239–265 는 (z − 1)/(iz + i) 이 단위원을 실수축으로 보낸다는 것을 셈하고, (4)와 같은 종류의 내용이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[upper-half-plane|상반평면]]을 $\mathfrak{H} = \{z \in \mathbb{C} : 0 < \operatorname{Im} z\}$로, 중심이 $0$이고 반지름이 $1$인 열린 원판을 $\mathbb{D}$로 쓴다. 오른쪽 반평면 $\mathbb{H}_0 = \{s \in \mathbb{C} : 0 < \operatorname{Re} s\}$은 [[right-half-plane|오른쪽 반평면]]의 것이다. $\mathbb{D}$와 쌍정칙 함수는 [[biholomorphic-function|쌍정칙 함수]], 행렬 $N \in GL_2(\mathbb{C})$가 정하는 뫼비우스 변환과 $NP$는 [[moebius-transformation|뫼비우스 변환]], 함수 $\jmath : \mathbb{C} \to \mathbb{P}^1(\mathbb{C})$와 무한원점 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]], $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]]의 것이다.

$p \in \mathfrak{H}$라 하자. $z \in \mathbb{C}$, $z \ne \overline{p}$에서의 값이
$$
\operatorname{Cay}_p(z) = \frac{z - p}{z - \overline{p}}
$$
인 함수를 $\operatorname{Cay}_p$로 쓴다. 특히 $p = i$일 때의
$$
\operatorname{Cay}(z) = \frac{z - i}{z + i} \quad (z \ne -i)
$$
를 **케일리 변환**(Cayley transform)이라 한다.

다음이 성립한다.

1. (상반평면에서 원판으로) $\operatorname{Cay}_p$를 $\mathfrak{H}$로 제한한 것은 $\mathfrak{H}$에서 $\mathbb{D}$로의 쌍정칙 함수이고 $\operatorname{Cay}_p(p) = 0$이다. 그 역함수의 $w \in \mathbb{D}$에서의 값은
   $$
   \frac{p - \overline{p}w}{1 - w}
   $$
   이다. 또 $\mathfrak{H}$의 점 $z$에서 $\operatorname{Cay}_p$의 미분계수는 $\dfrac{p - \overline{p}}{(z - \overline{p})^2}$이고, $z = p$에서 그 절댓값은 $\dfrac{1}{2\operatorname{Im} p}$이다.
2. (절댓값) $z \ne \overline{p}$이면
   $$
   1 - |\operatorname{Cay}_p(z)|^2 = \frac{4\operatorname{Im} p \operatorname{Im} z}{|z - \overline{p}|^2}
   $$
   이다. 따라서 $z \ne \overline{p}$일 때 $|\operatorname{Cay}_p(z)|$가 $1$보다 작은 것, $1$인 것, $1$보다 큰 것은 각각 정확히 $\operatorname{Im} z > 0$일 때, $\operatorname{Im} z = 0$일 때, $\operatorname{Im} z < 0$일 때이다.
3. (케일리 변환) 케일리 변환은 $\mathfrak{H}$에서 $\mathbb{D}$로의 쌍정칙 함수를 준다. $\operatorname{Cay}(i) = 0$이고, 역함수의 $w \in \mathbb{D}$에서의 값은 $i\,\dfrac{1 + w}{1 - w}$이다. $\mathfrak{H}$의 점 $z$에서 미분계수는 $\dfrac{2i}{(z + i)^2}$이고 $z = i$에서는 $-\dfrac{i}{2}$이다.
4. (경계) 행렬 $N_p = \begin{pmatrix} 1 & -p \\ 1 & -\overline{p} \end{pmatrix}$는 $GL_2(\mathbb{C})$에 속하고, $z \ne \overline{p}$이면 $N_p\jmath(z) = \jmath(\operatorname{Cay}_p(z))$이다. $N_p$가 정하는 뫼비우스 변환은 $\jmath(\overline{p})$를 $[1 : 0]$으로, $[1 : 0]$을 $\jmath(1)$로 보내고, 집합
   $$
   \{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}
   $$
   을 $\jmath(\mathbb{T})$로 보내는 전단사를 준다. $t$가 실수이면
   $$
   \operatorname{Cay}(t) = \frac{t^2 - 1}{t^2 + 1} - \frac{2t}{t^2 + 1}\,i
   $$
   이다.
5. (오른쪽 반평면과의 관계) $s \in \mathbb{H}_0$이면 $is \in \mathfrak{H}$이고 $\operatorname{Cay}(is) = \dfrac{s - 1}{s + 1}$이다. 이것은 [[elementary-biholomorphic-maps|기본 함수가 주는 쌍정칙 함수]]의 (5)의 (i)에 나오는 $\mathbb{D}$에서 $\mathbb{H}_0$으로의 쌍정칙 함수의 역함수의 $s$에서의 값과 같다.
:::

:::english
We write $\mathfrak{H} = \{z \in \mathbb{C} : 0 < \operatorname{Im} z\}$ for the upper half-plane and $\mathbb{D}$ for the open disk with center $0$ and radius $1$. The right half-plane $\mathbb{H}_0 = \{s \in \mathbb{C} : 0 < \operatorname{Re} s\}$, $\mathbb{D}$, biholomorphic functions, the Möbius transformation determined by a matrix $N \in GL_2(\mathbb{C})$ and the notation $NP$, the function $\jmath : \mathbb{C} \to \mathbb{P}^1(\mathbb{C})$ and the point at infinity $[1 : 0]$, and $\mathbb{T}$ are those of their entries. Complex numbers, $\operatorname{Re}$ and $\operatorname{Im}$, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers, the conjugate and the modulus are those of their entries.

Let $p \in \mathfrak{H}$. We write $\operatorname{Cay}_p$ for the function whose value at $z \in \mathbb{C}$, $z \ne \overline{p}$, is
$$
\operatorname{Cay}_p(z) = \frac{z - p}{z - \overline{p}}.
$$
In particular, the case $p = i$,
$$
\operatorname{Cay}(z) = \frac{z - i}{z + i} \quad (z \ne -i),
$$
is called the **Cayley transform**.

The following hold.

1. (From the upper half-plane to the disk) The restriction of $\operatorname{Cay}_p$ to $\mathfrak{H}$ is a biholomorphic function from $\mathfrak{H}$ to $\mathbb{D}$, and $\operatorname{Cay}_p(p) = 0$. The value of its inverse function at $w \in \mathbb{D}$ is
   $$
   \frac{p - \overline{p}w}{1 - w}.
   $$
   Moreover the derivative of $\operatorname{Cay}_p$ at a point $z$ of $\mathfrak{H}$ is $\dfrac{p - \overline{p}}{(z - \overline{p})^2}$, and at $z = p$ its modulus is $\dfrac{1}{2\operatorname{Im} p}$.
2. (Modulus) If $z \ne \overline{p}$, then
   $$
   1 - |\operatorname{Cay}_p(z)|^2 = \frac{4\operatorname{Im} p \operatorname{Im} z}{|z - \overline{p}|^2}.
   $$
   Hence for $z \ne \overline{p}$, $|\operatorname{Cay}_p(z)|$ is less than $1$, equal to $1$, greater than $1$ exactly when $\operatorname{Im} z > 0$, $\operatorname{Im} z = 0$, $\operatorname{Im} z < 0$ respectively.
3. (The Cayley transform) The Cayley transform gives a biholomorphic function from $\mathfrak{H}$ to $\mathbb{D}$. We have $\operatorname{Cay}(i) = 0$, and the value of the inverse function at $w \in \mathbb{D}$ is $i\,\dfrac{1 + w}{1 - w}$. The derivative at a point $z$ of $\mathfrak{H}$ is $\dfrac{2i}{(z + i)^2}$, which is $-\dfrac{i}{2}$ at $z = i$.
4. (Boundary) The matrix $N_p = \begin{pmatrix} 1 & -p \\ 1 & -\overline{p} \end{pmatrix}$ belongs to $GL_2(\mathbb{C})$, and $N_p\jmath(z) = \jmath(\operatorname{Cay}_p(z))$ for $z \ne \overline{p}$. The Möbius transformation determined by $N_p$ sends $\jmath(\overline{p})$ to $[1 : 0]$ and $[1 : 0]$ to $\jmath(1)$, and it gives a bijection from the set
   $$
   \{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}
   $$
   to $\jmath(\mathbb{T})$. If $t$ is a real number, then
   $$
   \operatorname{Cay}(t) = \frac{t^2 - 1}{t^2 + 1} - \frac{2t}{t^2 + 1}\,i.
   $$
5. (Relation with the right half-plane) If $s \in \mathbb{H}_0$, then $is \in \mathfrak{H}$ and $\operatorname{Cay}(is) = \dfrac{s - 1}{s + 1}$. This equals the value at $s$ of the inverse of the biholomorphic function from $\mathbb{D}$ to $\mathbb{H}_0$ in (5)(i) of the entry on biholomorphic functions given by elementary functions.
:::

## 직관

$|z - i|$는 $z$에서 $i$까지의 거리이고 $|z + i|$는 $-i$까지의 거리입니다. 실수축은 $i$와 $-i$에서 같은 거리에 있는 점들로 이루어지고, 그 위쪽의 점은 $i$에 더 가깝습니다. 그래서 두 거리의 비 $|z - i|/|z + i|$는 위쪽에서 $1$보다 작고, 실수축에서 $1$이고, 아래쪽에서 $1$보다 큽니다. 상반평면이 원판이 되는 까닭이 이것입니다.

$i$는 특별한 점이 아닙니다. $p$가 상반평면의 점이면 $p$와 $\overline{p}$에서 같은 거리에 있는 점들도 실수축을 이룹니다. 그래서 $\operatorname{Cay}_p$도 상반평면을 원판으로 보내고, 이번에는 $p$가 중심으로 갑니다.

실수축은 끝없이 뻗어 있는데 단위원은 닫혀 있습니다. $|t|$가 아주 큰 실수 $t$에서 $\operatorname{Cay}(t)$의 값은 $1$에 가깝습니다. $1$은 어떤 실수에서의 값도 아니고, 그 자리는 무한원점이 채웁니다.

이 함수가 있으면 상반평면에서의 물음을 원판에서의 물음으로 바꿀 수 있습니다. 원판에서는 중심 $0$에서의 멱급수와 $|w| < 1$이라는 어림을 바로 쓸 수 있습니다.

## 증명

:::idea
$|z - \overline{p}|^2 - |z - p|^2$을 셈하면 $4\operatorname{Im} p \operatorname{Im} z$이다. 그래서 상반평면의 점은 원판으로 간다. 거꾸로 $w \in \mathbb{D}$에서 $w = (z - p)/(z - \overline{p})$를 $z$에 대하여 풀고, 그 $z$가 상반평면에 든다는 것을 다시 (2)로 확인한다.
:::

:::hint
$|u - v|^2 = |u|^2 + |v|^2 - 2\operatorname{Re}(u\overline{v})$를 $v = p$와 $v = \overline{p}$에 쓰고 뺀다. $\operatorname{Re}(zp) - \operatorname{Re}(z\overline{p})$는 $-2\operatorname{Im} z \operatorname{Im} p$이다.
:::

:::proof
$\operatorname{Im} \overline{p} = -\operatorname{Im} p < 0$이므로 $\overline{p} \notin \mathfrak{H}$이고, $\operatorname{Cay}_p$는 $\mathfrak{H}$ 전체에서 정해진다.

**(2)** $|\overline{p}| = |p|$이므로 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
&|z - \overline{p}|^2 - |z - p|^2 \\
&\quad = 2\operatorname{Re}(z\overline{p}) - 2\operatorname{Re}(zp) \\
&\quad = 4\operatorname{Im} z \operatorname{Im} p
\end{aligned}
$$
이다. 마지막 등식은 $\operatorname{Re}(zp) = \operatorname{Re} z \operatorname{Re} p - \operatorname{Im} z \operatorname{Im} p$와 $\operatorname{Re}(z\overline{p}) = \operatorname{Re} z \operatorname{Re} p + \operatorname{Im} z \operatorname{Im} p$에서 나온다. $|z - \overline{p}|^2 > 0$으로 나누면 구하는 식이다. $\operatorname{Im} p > 0$이므로 $1 - |\operatorname{Cay}_p(z)|^2$의 부호는 $\operatorname{Im} z$의 부호와 같다.

**(4)의 첫 문장.** $\det N_p = -\overline{p} + p = 2i\operatorname{Im} p \ne 0$이므로 $N_p \in GL_2(\mathbb{C})$이고, 등식은 뫼비우스 변환의 (1)의 (i)이다.

**(1)** (4)의 첫 문장과 뫼비우스 변환의 (6)에 의해, $\operatorname{Cay}_p$를 열린집합 $\mathfrak{H}$로 제한한 것은 $\mathfrak{H}$에서 그 상으로의 쌍정칙 함수이고 미분계수는 $\det N_p/(z - \overline{p})^2 = (p - \overline{p})/(z - \overline{p})^2$이다. 상이 $\mathbb{D}$임을 보이자. $z \in \mathfrak{H}$이면 (2)에 의해 $\operatorname{Cay}_p(z) \in \mathbb{D}$이다. 거꾸로 $w \in \mathbb{D}$라 하자. $w \ne 1$이므로 $z = (p - \overline{p}w)/(1 - w)$로 둘 수 있고
$$
\begin{aligned}
z - p &= \frac{(p - \overline{p})w}{1 - w}, \\
z - \overline{p} &= \frac{p - \overline{p}}{1 - w}
\end{aligned}
$$
이다. $p \ne \overline{p}$이므로 $z \ne \overline{p}$이고 $\operatorname{Cay}_p(z) = w$이다. $|w| < 1$이므로 (2)에 의해 $z \in \mathfrak{H}$이다. 따라서 상은 $\mathbb{D}$이고 역함수의 값은 이 $z$이다. $z = p$이면 미분계수는 $1/(p - \overline{p}) = 1/(2i\operatorname{Im} p)$이고 그 절댓값은 $1/(2\operatorname{Im} p)$이다.

**(3)** $\overline{i} = -i$이므로 (1)에서 $p = i$로 둔다. 역함수의 값은 $(i + iw)/(1 - w)$이고 미분계수는 $2i/(z + i)^2$이다. $z = i$이면 $2i/(2i)^2 = 1/(2i) = -i/2$이다.

**(4)** $N_p(\overline{p}, 1) = (\overline{p} - p, 0)$이고 $N_p(1, 0) = (1, 1)$이므로 $\jmath(\overline{p})$는 $[1 : 0]$으로, $[1 : 0]$은 $\jmath(1)$로 간다. $z \ne \overline{p}$일 때 $N_p\jmath(z) \in \jmath(\mathbb{T})$인 것은, $\jmath$가 단사이므로 정확히 $|\operatorname{Cay}_p(z)| = 1$일 때이고, (2)에 의해 정확히 $z$가 실수일 때이다. $N_p\jmath(\overline{p}) = [1 : 0]$은 $\jmath(\mathbb{T})$에 들지 않고 $\overline{p}$는 실수가 아니며, $N_p[1 : 0] = \jmath(1)$은 $\jmath(\mathbb{T})$에 든다. 따라서 $N_pP \in \jmath(\mathbb{T})$인 점 $P$ 전체는 $\{\jmath(t) : t \in \mathbb{R}\} \cup \{[1 : 0]\}$이다. 뫼비우스 변환은 전단사이므로 이 집합을 $\jmath(\mathbb{T})$로 보내는 전단사를 준다. 끝으로 $t$가 실수이면
$$
\begin{aligned}
\operatorname{Cay}(t) &= \frac{(t - i)^2}{(t + i)(t - i)} \\
&= \frac{t^2 - 1 - 2ti}{t^2 + 1}
\end{aligned}
$$
이다.

**(5)** $\operatorname{Im}(is) = \operatorname{Re} s > 0$이므로 $is \in \mathfrak{H}$이고, $\operatorname{Cay}(is) = (is - i)/(is + i) = (s - 1)/(s + 1)$이다. 기본 함수가 주는 쌍정칙 함수의 (5)의 (i)에 적힌 역함수의 식이 이것이다.
:::

## 예시와 반례

:::example[몇 점에서의 값]
$\operatorname{Cay}(0) = -1$, $\operatorname{Cay}(1) = -i$, $\operatorname{Cay}(-1) = i$입니다. $0$에서 오른쪽으로 가면 값은 단위원을 $-1$에서 $-i$를 지나 $1$ 쪽으로 돕니다. 허수축 위의 점 $iy$($y > 0$)에서는 (5)에 의해 $\operatorname{Cay}(iy) = (y - 1)/(y + 1)$이고, 이 값들은 $-1$과 $1$ 사이의 실수입니다. $\operatorname{Cay}(2i) = 1/3$이고 $\operatorname{Cay}(i/2) = -1/3$입니다.
:::

:::example[중심으로 보낼 점 고르기]
$p = 1 + 2i$이면
$$
\operatorname{Cay}_p(z) = \frac{z - 1 - 2i}{z - 1 + 2i}
$$
입니다. $\operatorname{Cay}_p(p) = 0$이고, $z = 1$에서 값은 $-1$입니다. (1)에 의해 $p$에서 미분계수의 절댓값은 $1/4$입니다. $\operatorname{Im} p$가 클수록 이 값은 작습니다. $\operatorname{Im} p = 1/2$이면 $1$이고, 그보다 실수축에 가까운 $p$에서는 $1$보다 큽니다.
:::

:::counterexample[실수축에서 빠지는 값]
실수 $t$에서 $\operatorname{Cay}(t) = 1$이면 $t - i = t + i$이어야 하는데 그런 $t$는 없습니다. 그래서 $\mathbb{R}$의 점에서의 값 전체는 $\mathbb{T}$가 아니라 $\mathbb{T} - \{1\}$입니다. (4)에서 $[1 : 0]$을 더한 까닭입니다. 역함수의 식 $i(1 + w)/(1 - w)$도 $w = 1$에서는 뜻이 없습니다.
:::

:::counterexample[아래쪽의 점]
$z = -2i$이면 $\operatorname{Cay}(z) = (-3i)/(-i) = 3$입니다. $\operatorname{Im} z < 0$이고 $z \ne -i$이면 값의 절댓값은 $1$보다 크고, $-i$에서는 값이 정해지지 않습니다. 쌍정칙 함수 $\mathfrak{H} \to \mathbb{D}$라고 할 때는 정의역을 $\mathfrak{H}$로 줄인 것입니다.
:::

## 확인 질문

:::check[제1사분면은 어디로 갑니까?]
$z \in \mathfrak{H}$일 때 $\operatorname{Cay}(z) = (z - i)\overline{(z + i)}/|z + i|^2$의 허수부는 $-2\operatorname{Re} z/|z + i|^2$입니다. 그래서 $\operatorname{Re} z > 0$인 것은 정확히 값의 허수부가 $0$보다 작을 때이고, 제1사분면 $\{z : \operatorname{Re} z > 0, \operatorname{Im} z > 0\}$의 상은 $\{w \in \mathbb{D} : \operatorname{Im} w < 0\}$입니다.
:::

:::check[$\mathfrak{H}$에서 $\mathbb{D}$로 가는 쌍정칙 함수로서 $2i$를 $0$으로 보내는 것을 하나 찾으면?]
$p = 2i$로 두면 $\operatorname{Cay}_{2i}(z) = (z - 2i)/(z + 2i)$입니다. $z/2$도 상반평면의 점이므로 $\operatorname{Cay}(z/2)$로 써도 같은 함수입니다.
:::
