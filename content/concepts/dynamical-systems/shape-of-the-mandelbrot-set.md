---
title: 망델브로 집합 속의 심장형과 원판
title_en: A Cardioid and a Disk in the Mandelbrot Set
aliases: [망델브로 집합의 모양, 망델브로 집합의 중심 심장형, 주기 2 원판, main cardioid of the Mandelbrot set, period two disk]
kind: theorem
field: dynamical-systems
msc: ["37F46", "37F10"]
level: undergrad
summary: "z²+c 에 끌어당기는 고정점이 있는 c 전체는 심장형의 안쪽이고, 끌어당기는 주기 2 인 궤도가 있는 c 전체는 중심이 −1 이고 반지름이 1/4 인 원판임을 증명한다. 두 집합의 폐포는 망델브로 집합의 부분집합이고 −3/4 한 점에서 만난다. −2 와 1/4 은 망델브로 집합의 경계점이다."
requires: [filled-julia-set, julia-set, mandelbrot-set, complex-number, complex-field, modulus-of-complex-number, complex-plane-as-metric-space, interior-and-closure, boundary, zero-derivative-on-a-region, iterates-of-a-map, periodic-point-of-a-map, cantor-julia-sets, open-mapping-theorem, continuous-image-of-connected, continuous-image-of-compact, compact-subsets-of-complex-plane, nth-roots-of-complex-numbers]
proof: full
sources:
  - ref: milnor-one-complex-variable
    loc: "Appendix F (PDF p.116, 절 안의 쪽 F-1); §3 의 Figure 1d (PDF p.18, 절 안의 쪽 3-3)"
    checked: original
    note: "출처는 원점이 곱셈인자 λ 인 고정점인 꼴 ω²+λω 를 z²+c 로 옮기는 식 4c = λ(2 − λ) 를 적는다. (1)의 (i)의 식과 같다. 출처는 끌어당기는 주기 궤도를 갖는 c 전체의 열린집합을 H 로 쓰고 M 의 부분집합이라고 적으며, 가운데의 심장형을 L₀ 으로 쓴다. (1)의 M₁ 과 (2)의 M₂ 는 H 의 부분집합이다. 참고 블록 '망델브로 집합의 연결'에 적은 두아디와 허버드의 결과도 이 쪽에 있다. 진술의 증명은 이 사이트의 도구로 썼다. 반례 '망델브로 집합에는 두 집합 밖의 점이 더 있다'에서 주기 3 인 궤도를 갖는 실수 c 는 출처의 Figure 1d 가 줄리아 집합을 그린 z² − 1.75488… 의 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
함수 $f_c(z) = z^2 + c$는 [[filled-julia-set|z²+c 의 채워진 줄리아 집합]], 주기 궤도의 곱셈인자와 끌어당기는 주기 궤도는 [[julia-set|줄리아 집합]], 망델브로 집합 $\operatorname{Mand}$는 [[mandelbrot-set|망델브로 집합]]의 것이다. 복소수는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$의 위상과 열린 공 $B(a, r)$, 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 내부 $\operatorname{Int}$와 폐포는 [[interior-and-closure|내부와 폐포]], 경계 $\partial$는 [[boundary|경계]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 고정점은 [[iterates-of-a-map|함수의 반복과 궤도]], 주기 $2$인 주기 궤도는 [[periodic-point-of-a-map|주기점과 가장 작은 주기]]의 것이다. 고정점 $z$의 곱셈인자는 주기 $1$인 주기 궤도 $\{z\}$의 곱셈인자이다.

**두 집합.** $f_c$가 끌어당기는 고정점을 갖는 복소수 $c$ 전체의 집합을 $\mathrm{M}_1$, 끌어당기는 주기 $2$인 주기 궤도를 갖는 복소수 $c$ 전체의 집합을 $\mathrm{M}_2$로 쓴다.

다음이 성립한다. 아래에서 $c$와 $\lambda$는 복소수이다.

1. (**끌어당기는 고정점**)
   - (i) $f_c$가 곱셈인자 $\lambda$인 고정점을 갖는 것은 정확히 $c = \dfrac{\lambda}{2} - \dfrac{\lambda^2}{4}$일 때이다.
   - (ii) $\mathrm{M}_1 = \Bigl\{\dfrac{\lambda}{2} - \dfrac{\lambda^2}{4} : |\lambda| < 1\Bigr\}$이고, 이 집합은 영역이다.
   - (iii) $\overline{\mathrm{M}_1} = \Bigl\{\dfrac{\lambda}{2} - \dfrac{\lambda^2}{4} : |\lambda| \le 1\Bigr\} \subseteq \operatorname{Mand}$이다.
2. (**끌어당기는 주기 $2$인 주기 궤도**)
   - (i) $c = -\dfrac34$이면 $f_c$에는 주기 $2$인 점이 없다. $c \ne -\dfrac34$이면 $f_c$의 주기 $2$인 주기 궤도는 정확히 하나이고, 그것은 $z^2 + z + c + 1 = 0$인 $z$ 전체의 집합이며, 곱셈인자는 $4(c + 1)$이다.
   - (ii) $\mathrm{M}_2 = B\bigl(-1, \tfrac14\bigr)$이고 $\overline{\mathrm{M}_2} = C\bigl(-1, \tfrac14\bigr) \subseteq \operatorname{Mand}$이다.
3. (만나는 곳) $\mathrm{M}_1 \cap \mathrm{M}_2 = \emptyset$이고 $\overline{\mathrm{M}_1} \cap \overline{\mathrm{M}_2} = \bigl\{-\tfrac34\bigr\}$이다.
4. (내부와 경계)
   - (i) $\mathrm{M}_1 \cup \mathrm{M}_2 \subseteq \operatorname{Int}(\operatorname{Mand})$이다. 특히 $\operatorname{Mand}$의 내부는 공집합이 아니다.
   - (ii) $-2$와 $\tfrac14$은 $\partial \operatorname{Mand}$의 원소이다.
   - (iii) $-2 \notin \overline{\mathrm{M}_1} \cup \overline{\mathrm{M}_2}$이다. 따라서 $\overline{\mathrm{M}_1} \cup \overline{\mathrm{M}_2} \ne \operatorname{Mand}$이다.
:::

:::english
The function $f_c(z) = z^2 + c$ is that of the entry on the filled Julia set of $z^2 + c$, multipliers of periodic orbits and attracting periodic orbits are those of the entry on the Julia set, and the Mandelbrot set $\operatorname{Mand}$ is that of the entry on the Mandelbrot set. Complex numbers, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers, and moduli are those of the entries of those names. The topology of $\mathbb{C}$, open balls $B(a, r)$ and closed balls $C(a, r)$ are those of the entry on the metric of the complex plane; the interior $\operatorname{Int}$, closures, the boundary $\partial$ and regions are those of the entries of those names. Fixed points are those of the entry on iterates and orbits of a map, and periodic orbits of period $2$ are those of the entry on periodic points and least periods. The multiplier of a fixed point $z$ is that of the periodic orbit $\{z\}$ of period $1$.

**Two sets.** Let $\mathrm{M}_1$ be the set of all complex numbers $c$ for which $f_c$ has an attracting fixed point, and $\mathrm{M}_2$ the set of all complex numbers $c$ for which $f_c$ has an attracting periodic orbit of period $2$.

The following hold. Below, $c$ and $\lambda$ are complex numbers.

1. (**Attracting fixed points**)
   - (i) $f_c$ has a fixed point with multiplier $\lambda$ exactly when $c = \dfrac{\lambda}{2} - \dfrac{\lambda^2}{4}$.
   - (ii) $\mathrm{M}_1 = \Bigl\{\dfrac{\lambda}{2} - \dfrac{\lambda^2}{4} : |\lambda| < 1\Bigr\}$, and this set is a region.
   - (iii) $\overline{\mathrm{M}_1} = \Bigl\{\dfrac{\lambda}{2} - \dfrac{\lambda^2}{4} : |\lambda| \le 1\Bigr\} \subseteq \operatorname{Mand}$.
2. (**Attracting periodic orbits of period $2$**)
   - (i) If $c = -\dfrac34$, then $f_c$ has no point of period $2$. If $c \ne -\dfrac34$, then $f_c$ has exactly one periodic orbit of period $2$; it is the set of all $z$ with $z^2 + z + c + 1 = 0$, and its multiplier is $4(c + 1)$.
   - (ii) $\mathrm{M}_2 = B\bigl(-1, \tfrac14\bigr)$ and $\overline{\mathrm{M}_2} = C\bigl(-1, \tfrac14\bigr) \subseteq \operatorname{Mand}$.
3. (Where they meet) $\mathrm{M}_1 \cap \mathrm{M}_2 = \emptyset$ and $\overline{\mathrm{M}_1} \cap \overline{\mathrm{M}_2} = \bigl\{-\tfrac34\bigr\}$.
4. (Interior and boundary)
   - (i) $\mathrm{M}_1 \cup \mathrm{M}_2 \subseteq \operatorname{Int}(\operatorname{Mand})$. In particular, the interior of $\operatorname{Mand}$ is nonempty.
   - (ii) $-2$ and $\tfrac14$ are elements of $\partial \operatorname{Mand}$.
   - (iii) $-2 \notin \overline{\mathrm{M}_1} \cup \overline{\mathrm{M}_2}$. Hence $\overline{\mathrm{M}_1} \cup \overline{\mathrm{M}_2} \ne \operatorname{Mand}$.
:::

## 직관

망델브로 집합의 그림에서 가장 큰 부분은 오른쪽이 오목하게 들어간 심장 모양이고, 그 왼쪽에 원판이 하나 붙어 있습니다. 이 항목은 그 두 부분이 정확히 무엇인지를 식으로 말합니다. 심장 모양의 안쪽은 $f_c$에 끌어당기는 고정점이 있는 $c$의 집합이고, 원판의 안쪽은 끌어당기는 주기 $2$인 궤도가 있는 $c$의 집합입니다.

고정점 $z$의 곱셈인자는 $2z$이므로, 곱셈인자 $\lambda$를 알면 고정점 $\frac{\lambda}{2}$와 $c$를 모두 되찾을 수 있습니다. $\lambda$가 단위원을 한 바퀴 돌 때 $c = \frac{\lambda}{2} - \frac{\lambda^2}{4}$이 그리는 곡선이 심장형(cardioid)입니다. $\lambda = 1$에서 뾰족한 점 $\frac14$을, $\lambda = -1$에서 왼쪽 끝 $-\frac34$을 지납니다.

이 두 집합이 망델브로 집합에 드는 까닭은 [[cantor-julia-sets|망델브로 집합 밖의 줄리아 집합]]에 있습니다. $c$가 망델브로 집합 밖에 있으면 주기 궤도가 모두 밀어내므로, 끌어당기는 궤도가 하나라도 있으면 $c$는 망델브로 집합의 원소입니다. $0$의 궤도를 직접 따라가 유계임을 보일 필요가 없습니다.

## 증명

:::idea
고정점의 곱셈인자 $\lambda = 2z$로 $c$를 나타낸다. 주기 $2$인 두 점은 합이 $-1$, 곱이 $c + 1$이므로 곱셈인자가 $4(c + 1)$이다. 곱셈인자의 절댓값이 $1$ 이하인 $c$는 망델브로 집합의 원소이다. 두 집합이 만나는 곳은 $1 - 4c = (1 - \lambda)^2$에서 읽는다.
:::

:::hint
$p$와 $q$가 주기 $2$인 주기 궤도의 두 점이면 $p^2 + c = q$이고 $q^2 + c = p$입니다. 두 식을 빼 보세요.
:::

:::proof
$\varphi(\lambda) = \dfrac{\lambda}{2} - \dfrac{\lambda^2}{4}$로 두면 $\varphi$는 상수가 아닌 복소 다항함수이므로 정칙함수이고 연속이다. "판정"은 [[cantor-julia-sets|망델브로 집합 밖의 줄리아 집합]]의 (6)의 (ii), 곧 곱셈인자의 절댓값이 $1$ 이하인 주기 궤도가 있으면 $c \in \operatorname{Mand}$라는 것을 가리킨다. 곱셈인자의 식은 [[julia-set|줄리아 집합]]의 (5)의 (i)이다.

**1의 증명.** (i) 고정점 $z$의 곱셈인자는 $2z$이다. $z$가 곱셈인자 $\lambda$인 고정점이면 $z = \frac{\lambda}{2}$이고 $c = z - z^2 = \varphi(\lambda)$이다. 거꾸로 $c = \varphi(\lambda)$이면 $z = \frac{\lambda}{2}$에서 $z^2 + c = \frac{\lambda}{2} = z$이고 곱셈인자는 $\lambda$이다.

(ii) 등식은 (i)과 끌어당긴다는 말의 정의에서 나온다. $\mathrm{M}_1 = \varphi(B(0, 1))$은 [[open-mapping-theorem|정칙함수의 열린 사상 정리]]의 (3)의 (ii)에 의해 열린집합이고, [[continuous-image-of-connected|연결공간의 연속 상]]의 (2)에 의해 연결이다. $B(0, 1)$이 영역이기 때문이다([[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 (1)의 (ii)).

(iii) $\varphi(C(0, 1))$은 콤팩트 집합의 연속 상이므로 콤팩트이고([[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)) 닫힌집합이다([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)). $\mathrm{M}_1$을 포함하므로 $\overline{\mathrm{M}_1}$도 포함한다. 거꾸로 $|\lambda| \le 1$이라 하자. $0 < t < 1$인 실수 $t$에서 $\varphi(t\lambda) \in \mathrm{M}_1$이고 $t$가 $1$에 가까워지면 $\varphi(t\lambda)$는 $\varphi(\lambda)$에 얼마든지 가까워지므로 $\varphi(\lambda) \in \overline{\mathrm{M}_1}$이다. $c = \varphi(\lambda)$이고 $|\lambda| \le 1$이면 (i)과 판정에 의해 $c \in \operatorname{Mand}$이다.

**2의 증명.** (i) $\{p, q\}$가 주기 $2$인 주기 궤도라 하자. $p \ne q$이고 $p^2 + c = q$, $q^2 + c = p$이다. 두 식을 빼면 $(p - q)(p + q) = -(p - q)$이므로 $p + q = -1$이다. $q = -1 - p$를 첫 식에 넣으면 $p^2 + p + c + 1 = 0$이고, $p$와 $q$를 바꾸면 $q^2 + q + c + 1 = 0$이다. 모든 복소수 $z$에서
$$
\begin{aligned}
&(z - p)(z - q) \\
&\quad = z^2 - (p + q)z + pq \\
&\quad = z^2 + z + p(-1 - p) \\
&\quad = z^2 + z + c + 1
\end{aligned}
$$
이므로 이 궤도는 $z^2 + z + c + 1 = 0$인 $z$ 전체의 집합이다. 따라서 주기 $2$인 주기 궤도는 많아야 하나이다. $pq = c + 1$이므로 곱셈인자는 $2^2 pq = 4(c + 1)$이다.

$p = -\frac12 + u$로 두면 $p^2 + p + c + 1 = u^2 + c + \frac34$이다. $c = -\frac34$이면 이 식이 $0$인 것은 $u = 0$일 때뿐이므로 $z^2 + z + c + 1 = 0$인 $z$는 $-\frac12$ 하나이고, 주기 $2$인 점은 없다. $c \ne -\frac34$이면 $u^2 = -c - \frac34$인 $u$를 잡는다([[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (3)). $u \ne 0$이고, $p = -\frac12 + u$와 $q = -\frac12 - u$는 서로 다르며 $p + q = -1$이다. $p^2 + c = -1 - p = q$이고 마찬가지로 $q^2 + c = p$이므로 $\{p, q\}$는 주기 $2$인 주기 궤도이다.

(ii) (i)에 의해 $c \in \mathrm{M}_2$인 것은 정확히 $c \ne -\frac34$이고 $|4(c + 1)| < 1$일 때이다. $c = -\frac34$이면 $|4(c + 1)| = 1$이므로 앞의 조건은 저절로 성립한다. 따라서 $\mathrm{M}_2 = B(-1, \frac14)$이다. $C(-1, \frac14)$은 닫힌집합이므로 $\overline{\mathrm{M}_2}$를 포함한다. 거꾸로 $c \in C(-1, \frac14)$이면 $0 < t < 1$인 실수 $t$에서 $-1 + t(c + 1) \in \mathrm{M}_2$이고 $t$가 $1$에 가까워지면 이 점은 $c$에 얼마든지 가까워지므로 $c \in \overline{\mathrm{M}_2}$이다.

$c \in C(-1, \frac14)$이라 하자. $c \ne -\frac34$이면 주기 $2$인 주기 궤도의 곱셈인자의 절댓값이 $1$ 이하이므로 판정에 의해 $c \in \operatorname{Mand}$이다. $c = -\frac34$이면 $c = \varphi(-1)$이므로 (1)의 (iii)에 의해 $c \in \operatorname{Mand}$이다.

**3의 증명.** $c = \varphi(\lambda)$이면 $1 - 4c = (1 - \lambda)^2$이므로 $4(c + 1) = 5 - (1 - \lambda)^2$이고
$$
|4(c + 1)| \ge 5 - |1 - \lambda|^2
$$
이다. $|\lambda| < 1$이면 $|1 - \lambda| < 2$이므로 $|4(c + 1)| > 1$이고 $c \notin \mathrm{M}_2$이다.

$c \in \overline{\mathrm{M}_1} \cap \overline{\mathrm{M}_2}$라 하자. $|\lambda| \le 1$인 $\lambda$로 $c = \varphi(\lambda)$이고 $|4(c + 1)| \le 1$이므로 $|1 - \lambda|^2 \ge 4$이다. 그런데
$$
\begin{aligned}
|1 - \lambda|^2 &= 1 - 2\operatorname{Re}\lambda + |\lambda|^2 \\
&\le 2 - 2\operatorname{Re}\lambda
\end{aligned}
$$
이므로 $\operatorname{Re}\lambda \le -1$이고, $|\lambda| \le 1$과 합하면 $\lambda = -1$이다. 따라서 $c = \varphi(-1) = -\frac34$이다. 거꾸로 $-\frac34 = \varphi(-1) \in \overline{\mathrm{M}_1}$이고 $\bigl|-\frac34 + 1\bigr| = \frac14$이므로 $-\frac34 \in \overline{\mathrm{M}_2}$이다.

**4의 증명.** (i) $\mathrm{M}_1$과 $\mathrm{M}_2$는 열린집합이고 (1)과 (2)에 의해 $\operatorname{Mand}$의 부분집합이다. $0 = \varphi(0) \in \mathrm{M}_1$이다.

(ii) [[mandelbrot-set|망델브로 집합]]의 (4)에 의해 $-2$와 $\frac14$은 $\operatorname{Mand}$의 원소이고, 모든 실수 $\varepsilon > 0$에서 $-2 - \varepsilon$과 $\frac14 + \varepsilon$은 $\operatorname{Mand}$의 원소가 아니다. 따라서 두 점의 어느 근방도 $\operatorname{Mand}$의 점과 $\operatorname{Mand}$에 들지 않는 점을 함께 갖는다.

(iii) $|-2 + 1| = 1 > \frac14$이므로 $-2 \notin \overline{\mathrm{M}_2}$이다. $-2 = \varphi(\lambda)$이면 $(1 - \lambda)^2 = 1 - 4 \cdot (-2) = 9$이므로 $\lambda = -2$이거나 $\lambda = 4$이고, 어느 쪽도 $|\lambda| \le 1$이 아니다. (1)의 (iii)에 의해 $-2 \notin \overline{\mathrm{M}_1}$이다. $-2 \in \operatorname{Mand}$이므로 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[두 집합의 가운데 점]
$c = 0$이면 고정점 $0$의 곱셈인자가 $0$입니다. $c = -1$이면 $0$과 $-1$이 주기 $2$인 주기 궤도를 이루고, 곱셈인자는 $4(-1 + 1) = 0$입니다. 두 경우 모두 $0$ 자신이 주기 궤도의 점입니다.
:::

:::example[실수축에서 본 두 집합]
$\lambda$가 $-1$부터 $1$까지의 실수를 지나면 $\frac{\lambda}{2} - \frac{\lambda^2}{4} = \frac14 - \frac{(1 - \lambda)^2}{4}$은 $-\frac34$부터 $\frac14$까지 커집니다. $\overline{\mathrm{M}_2}$와 실수축이 만나는 곳은 $-\frac54$부터 $-\frac34$까지입니다. 망델브로 집합과 실수축이 만나는 곳은 $-2$부터 $\frac14$까지이므로, 두 폐포는 그 가운데 $-\frac54$ 이상인 부분을 덮습니다.
:::

:::counterexample[망델브로 집합에는 두 집합 밖의 점이 더 있다]
$c = i$는 $\operatorname{Mand}$의 원소입니다. $|i + 1| = \sqrt2 > \frac14$이므로 $i \notin \overline{\mathrm{M}_2}$입니다. $i = \frac{\lambda}{2} - \frac{\lambda^2}{4}$이면 $|1 - \lambda|^2 = |1 - 4i| = \sqrt{17} > 4$이므로 $|\lambda| > 1$이고, $i \notin \overline{\mathrm{M}_1}$입니다.

주기가 더 긴 끌어당기는 궤도도 있습니다. 실수 $c$에 대하여 $c^3 + 2c^2 + c + 1$은 $c = -2$에서 $-1$이고 $c = -\frac74$에서 $\frac{1}{64}$이므로, 그 사이에 값이 $0$인 $c$가 있습니다. 그 $c$에서 $0$은 $c$, $c^2 + c$를 거쳐 $0$으로 돌아오는 주기 $3$인 점이고 곱셈인자는 $0$입니다.
:::

:::remark[망델브로 집합의 연결]
두아디와 허버드는 $\operatorname{Mand}$가 연결임을 증명했습니다. 이 항목은 $\operatorname{Mand}$의 두 부분만 다루었고, 그 정리를 증명하지도 쓰지도 않았습니다. (3)에서 두 폐포가 한 점을 함께 가지므로 $\overline{\mathrm{M}_1} \cup \overline{\mathrm{M}_2}$가 연결이라는 것은 알 수 있지만, 이것은 $\operatorname{Mand}$ 전체에 대한 말이 아닙니다.
:::

## 확인 질문

:::check[끌어당기는 고정점은 몇 개까지 있을 수 있는가?]
$c$ 하나에 대하여 $f_c$의 고정점은 둘까지 있습니다. 둘 다 끌어당길 수 있을까요?

---

없습니다. 고정점은 $z^2 - z + c = 0$의 근이므로, 서로 다른 두 고정점의 합은 $1$이고 곱셈인자의 합은 $2$입니다. 두 곱셈인자의 절댓값이 모두 $1$보다 작으면 합의 절댓값이 $2$보다 작아야 하므로 모순입니다.
:::

:::check[$C(0, \frac14)$은 심장형에 드는가?]
[[mandelbrot-set|망델브로 집합]]의 (2)는 $C(0, \frac14) \subseteq \operatorname{Mand}$라고 말합니다. 이 원판은 $\overline{\mathrm{M}_1}$의 부분집합입니까?

---

그렇습니다. $\frac{\lambda}{2} - \frac{\lambda^2}{4} = c$는 $\lambda^2 - 2\lambda + 4c = 0$과 같고, 두 근의 곱은 $4c$입니다. $|c| \le \frac14$이면 곱의 절댓값이 $1$ 이하이므로 두 근 가운데 하나는 절댓값이 $1$ 이하입니다. 따라서 $c \in \overline{\mathrm{M}_1}$입니다.
:::
