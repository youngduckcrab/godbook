---
title: 노름을 늘리지 않는 선형사상의 평균
title_en: Averages of a Norm-Nonincreasing Linear Map
aliases: [준내적, 축소사상의 평균, 에르고딕 평균의 코시 성질, semi-inner product, ergodic averages, averages of a contraction]
kind: theorem
field: functional-analysis
msc: ["47A35", "46C05"]
level: undergrad
summary: 영벡터가 아닌 벡터의 길이가 0 일 수도 있는 준내적을 준 벡터공간에서 길이를 늘리지 않는 선형사상 U 를 거듭 적용해 평균을 낸다. 공간이 완비가 아니어도 이 평균의 열은 코시 열이고 길이는 하한으로 수렴한다는 것을 평행사변형 법칙으로 증명한다.
requires: [normed-space, normed-space-examples, vector-space-over-a-field, finite-sums-in-a-ring, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, polynomial-of-linear-map-over-a-field, inner-product-space, complex-inner-product-space, complex-conjugate, modulus-of-complex-number, standard-inner-product, square-root-exists, infimum-exists, upper-bound-and-supremum, limit-of-sequence, limit-of-sum-and-product, comparison-with-null-sequence, archimedean-property, mathematical-induction]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "7.3 von Neumann's ergodic theorem on Hilbert spaces, Theorem 7.4 와 증명 (pp.33–34)"
    checked: original
    note: "출처는 완비인 힐베르트 공간의 선형 등거리사상에 대해, 고정점의 공간과 그 직교 여공간으로 나누어 평균의 수렴을 증명한다. 이 항목은 완비도 양의 정부호도 가정하지 않으므로 직교분해를 쓰지 않고, 결론도 수렴이 아니라 코시 열이라는 (4)이다. 출처의 증명 가운데 Uy − y 의 평균을 망원 합으로 어림하는 자리(p.34)가 (2)의 (ii)와 같은 계산이다. (1)–(5)를 이 꼴로 적은 것과 (3), (4), (5)의 증명은 이 사이트에서 짠 것이다."
  - ref: mathlib4-ergodic-theory
    loc: "Analysis/InnerProductSpace/MeanErgodic.lean, LinearMap.tendsto_birkhoffAverage_of_ker_subset_closure :47, ContinuousLinearMap.tendsto_birkhoffAverage_orthogonalProjection :89"
    checked: original
    note: "출처의 :89 도 노름이 1 이하인 작용소를 다룬다(등거리사상일 필요가 없다). 완비인 공간에서 직교사영으로의 수렴을 말하고, 그 결론은 이 항목이 아니라 완비인 경우의 정리에 해당한다. :47 의 증명은 고정점과 fx − x 꼴의 점에서 따로 수렴을 보인다."
  - ref: shi-ergodic-theory-notes
    loc: "Week 2, Theorem 2.3 의 증명 (p.6)"
    checked: original
    note: "출처는 확률공간의 제곱적분가능한 함수의 공간에서 U ψ − ψ 의 평균이 (Uᴺ ψ − ψ)/N 이어서 0 으로 간다고 적는다. (2)의 (ii)의 첫 등식과 같은 계산이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
스칼라의 약속 $\mathbb{K}$($\mathbb{R}$이거나 $\mathbb{C}$), 절댓값 $|\alpha|$, 켤레 $\overline{\alpha}$, 실수부 $\operatorname{Re} \alpha$는 [[normed-space|노름공간]]의 것이고, $V$는 $\mathbb{K}$ 위의 [[vector-space-over-a-field|벡터공간]]이다. 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]], 선형사상은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 항등함수 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], 거듭제곱 $U^k$($U^0 = i_V$)는 [[polynomial-of-linear-map-over-a-field|선형사상의 거듭제곱]]의 것이다.

**준내적.** 함수 $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{K}$가 $V$ 위의 **준내적**(semi-inner product)인 것은 정확히 모든 $x, y, z \in V$와 $\alpha, \beta \in \mathbb{K}$에서 다음 세 조건이 성립할 때이다.

- (i) $\langle x, y \rangle = \overline{\langle y, x \rangle}$이다.
- (ii) $\langle \alpha x + \beta y, z \rangle = \alpha \langle x, z \rangle + \beta \langle y, z \rangle$이다.
- (iii) $\langle x, x \rangle$는 $0$ 이상인 실수이다.

$x \ne 0_V$인데 $\langle x, x \rangle = 0$인 것을 허락한다. $\langle x, x \rangle = 0$인 $x$가 $0_V$뿐인 준내적이 바로 내적이다. 준내적에서도 $\lVert x \rVert = \sqrt{\langle x, x \rangle}$로 쓴다. 준내적이 내적이면 이것은 내적이 정하는 노름이다.

**평균.** $U : V \to V$가 선형사상이고 모든 $x \in V$에서 $\lVert Ux \rVert \le \lVert x \rVert$라 하자. 자연수 $n$과 $f \in V$에 대하여
$$
\operatorname{Av}_n^{U} f = \frac{1}{n} \sum_{k=0}^{n-1} U^k f
$$
로 정하고, $U$가 분명하면 $\operatorname{Av}_n f$로 쓴다.

다음이 성립한다. $x, y, f \in V$, $\alpha \in \mathbb{K}$이고 $m$, $n$은 자연수, $i$는 $0$ 이상인 정수이다.

1. (준내적의 계산)
   - (i) $\lVert x + y \rVert^2 = \lVert x \rVert^2 + 2 \operatorname{Re} \langle x, y \rangle + \lVert y \rVert^2$이고 $\lVert x - y \rVert^2 = \lVert x \rVert^2 - 2 \operatorname{Re} \langle x, y \rangle + \lVert y \rVert^2$이다.
   - (ii) (코시–슈바르츠) $|\langle x, y \rangle| \le \lVert x \rVert\, \lVert y \rVert$이다.
   - (iii) $\lVert \alpha x \rVert = |\alpha|\, \lVert x \rVert$, $\lVert x + y \rVert \le \lVert x \rVert + \lVert y \rVert$, $\bigl|\lVert x \rVert - \lVert y \rVert\bigr| \le \lVert x - y \rVert$이다.
   - (iv) (평행사변형 법칙) $\lVert x + y \rVert^2 + \lVert x - y \rVert^2 = 2 \lVert x \rVert^2 + 2 \lVert y \rVert^2$이다.
2. (평균의 계산)
   - (i) $\operatorname{Av}_n : V \to V$는 선형사상이고 $\operatorname{Av}_1 = i_V$이다. $\lVert \operatorname{Av}_n f \rVert \le \lVert f \rVert$이다. $U$와 $\operatorname{Av}_n$은 서로 바꾸어 합성해도 같고, $\operatorname{Av}_m$과 $\operatorname{Av}_n$도 그렇다.
   - (ii) $\operatorname{Av}_n U f - \operatorname{Av}_n f = \frac{1}{n}(U^n f - f)$이고 $\lVert U \operatorname{Av}_n f - \operatorname{Av}_n f \rVert \le \frac{2}{n} \lVert f \rVert$이다.
   - (iii) $\lVert \operatorname{Av}_n U^i f - \operatorname{Av}_n f \rVert \le \frac{2i}{n} \lVert f \rVert$이다.
   - (iv) $\lVert \operatorname{Av}_n \operatorname{Av}_m f - \operatorname{Av}_n f \rVert \le \frac{m - 1}{n} \lVert f \rVert$이다.
3. (노름의 극한) $d = \inf\{\lVert \operatorname{Av}_n f \rVert : n \in \mathbb{N}\}$으로 두면 $\lim_{n \to \infty} \lVert \operatorname{Av}_n f \rVert = d$이다.
4. (평균의 열은 코시 열이다) $d$가 (3)의 수라 하자.
   - (i) $\delta \ge 0$이 실수이고 $N$이 $\lVert \operatorname{Av}_N f \rVert^2 \le d^2 + \delta$인 자연수이면, 모든 자연수 $n$, $m$에서
     $$
     \begin{aligned}
     &\lVert \operatorname{Av}_n f - \operatorname{Av}_m f \rVert \\
     &\quad \le 2\sqrt{\delta} \\
     &\quad + \Bigl(\frac{1}{n} + \frac{1}{m}\Bigr)(N - 1) \lVert f \rVert
     \end{aligned}
     $$
     이다.
   - (ii) 양의 실수 $\varepsilon$마다 자연수 $M$이 있어 $n, m \ge M$인 모든 자연수 $n$, $m$에서 $\lVert \operatorname{Av}_n f - \operatorname{Av}_m f \rVert < \varepsilon$이다.
5. (평균과의 내적) $g \in V$이고 $d$가 (3)의 수라 하자.
   - (i) $|\langle \operatorname{Av}_n f, U^i g \rangle - \langle \operatorname{Av}_n f, g \rangle| \le \frac{4i}{\sqrt{n}} \lVert f \rVert\, \lVert g \rVert$이다.
   - (ii) $\lim_{n \to \infty} \langle \operatorname{Av}_n f, f \rangle = d^2$이다.
   - (iii) 따라서 $\lVert \operatorname{Av}_n f \rVert$가 $0$으로 수렴하는 것, $\langle \operatorname{Av}_n f, f \rangle$가 $0$으로 수렴하는 것, $0$ 이상인 모든 정수 $i$에서 $\langle \operatorname{Av}_n f, U^i f \rangle$가 $0$으로 수렴하는 것은 서로 같은 말이다.

$V$가 완비라고도, $\langle \cdot, \cdot \rangle$가 내적이라고도 가정하지 않는다. 그래서 (4)는 $\operatorname{Av}_n f$가 어떤 벡터로 수렴한다고 말하지 않는다.
:::

:::english
The convention on scalars $\mathbb{K}$ ($\mathbb{R}$ or $\mathbb{C}$), the absolute value $|\alpha|$, the conjugate $\overline{\alpha}$ and the real part $\operatorname{Re} \alpha$ are those of normed spaces, and $V$ is a vector space over $\mathbb{K}$. Finite sums $\sum$, linear maps, the identity map $i_V$ and the powers $U^k$ (with $U^0 = i_V$) are as in the corresponding entries.

**Semi-inner product.** A function $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{K}$ is a **semi-inner product** on $V$ if and only if the following three conditions hold for all $x, y, z \in V$ and $\alpha, \beta \in \mathbb{K}$.

- (i) $\langle x, y \rangle = \overline{\langle y, x \rangle}$.
- (ii) $\langle \alpha x + \beta y, z \rangle = \alpha \langle x, z \rangle + \beta \langle y, z \rangle$.
- (iii) $\langle x, x \rangle$ is a real number that is at least $0$.

We allow $\langle x, x \rangle = 0$ with $x \ne 0_V$. An inner product is exactly a semi-inner product for which $0_V$ is the only $x$ with $\langle x, x \rangle = 0$. For a semi-inner product too we write $\lVert x \rVert = \sqrt{\langle x, x \rangle}$. If the semi-inner product is an inner product, this is the norm determined by the inner product.

**Averages.** Let $U : V \to V$ be a linear map with $\lVert Ux \rVert \le \lVert x \rVert$ for all $x \in V$. For a natural number $n$ and $f \in V$ put
$$
\operatorname{Av}_n^{U} f = \frac{1}{n} \sum_{k=0}^{n-1} U^k f ,
$$
and write $\operatorname{Av}_n f$ when $U$ is clear.

Then the following hold. Here $x, y, f \in V$, $\alpha \in \mathbb{K}$, $m$ and $n$ are natural numbers and $i$ is an integer with $i \ge 0$.

1. (Computing with a semi-inner product)
   - (i) $\lVert x + y \rVert^2 = \lVert x \rVert^2 + 2 \operatorname{Re} \langle x, y \rangle + \lVert y \rVert^2$ and $\lVert x - y \rVert^2 = \lVert x \rVert^2 - 2 \operatorname{Re} \langle x, y \rangle + \lVert y \rVert^2$.
   - (ii) (Cauchy–Schwarz) $|\langle x, y \rangle| \le \lVert x \rVert\, \lVert y \rVert$.
   - (iii) $\lVert \alpha x \rVert = |\alpha|\, \lVert x \rVert$, $\lVert x + y \rVert \le \lVert x \rVert + \lVert y \rVert$ and $\bigl|\lVert x \rVert - \lVert y \rVert\bigr| \le \lVert x - y \rVert$.
   - (iv) (Parallelogram law) $\lVert x + y \rVert^2 + \lVert x - y \rVert^2 = 2 \lVert x \rVert^2 + 2 \lVert y \rVert^2$.
2. (Computing with averages)
   - (i) $\operatorname{Av}_n : V \to V$ is a linear map and $\operatorname{Av}_1 = i_V$. We have $\lVert \operatorname{Av}_n f \rVert \le \lVert f \rVert$. The maps $U$ and $\operatorname{Av}_n$ commute, and so do $\operatorname{Av}_m$ and $\operatorname{Av}_n$.
   - (ii) $\operatorname{Av}_n U f - \operatorname{Av}_n f = \frac{1}{n}(U^n f - f)$ and $\lVert U \operatorname{Av}_n f - \operatorname{Av}_n f \rVert \le \frac{2}{n} \lVert f \rVert$.
   - (iii) $\lVert \operatorname{Av}_n U^i f - \operatorname{Av}_n f \rVert \le \frac{2i}{n} \lVert f \rVert$.
   - (iv) $\lVert \operatorname{Av}_n \operatorname{Av}_m f - \operatorname{Av}_n f \rVert \le \frac{m - 1}{n} \lVert f \rVert$.
3. (Limit of the norms) If $d = \inf\{\lVert \operatorname{Av}_n f \rVert : n \in \mathbb{N}\}$, then $\lim_{n \to \infty} \lVert \operatorname{Av}_n f \rVert = d$.
4. (The averages form a Cauchy sequence) Let $d$ be the number in (3).
   - (i) If $\delta \ge 0$ is a real number and $N$ is a natural number with $\lVert \operatorname{Av}_N f \rVert^2 \le d^2 + \delta$, then for all natural numbers $n$, $m$
     $$
     \begin{aligned}
     &\lVert \operatorname{Av}_n f - \operatorname{Av}_m f \rVert \\
     &\quad \le 2\sqrt{\delta} \\
     &\quad + \Bigl(\frac{1}{n} + \frac{1}{m}\Bigr)(N - 1) \lVert f \rVert .
     \end{aligned}
     $$
   - (ii) For every positive real number $\varepsilon$ there is a natural number $M$ such that $\lVert \operatorname{Av}_n f - \operatorname{Av}_m f \rVert < \varepsilon$ for all natural numbers $n, m \ge M$.
5. (Inner products with the averages) Let $g \in V$ and let $d$ be the number in (3).
   - (i) $|\langle \operatorname{Av}_n f, U^i g \rangle - \langle \operatorname{Av}_n f, g \rangle| \le \frac{4i}{\sqrt{n}} \lVert f \rVert\, \lVert g \rVert$.
   - (ii) $\lim_{n \to \infty} \langle \operatorname{Av}_n f, f \rangle = d^2$.
   - (iii) Hence the following are equivalent: $\lVert \operatorname{Av}_n f \rVert$ converges to $0$; $\langle \operatorname{Av}_n f, f \rangle$ converges to $0$; $\langle \operatorname{Av}_n f, U^i f \rangle$ converges to $0$ for every integer $i \ge 0$.

We assume neither that $V$ is complete nor that $\langle \cdot, \cdot \rangle$ is an inner product. So (4) does not say that $\operatorname{Av}_n f$ converges to some vector.
:::

## 직관

$U$를 한 번 더 적용해도 평균은 거의 바뀌지 않습니다. $n$개의 항 가운데 맨 앞 하나가 빠지고 맨 뒤에 하나가 들어올 뿐이기 때문입니다. (2)는 이 관찰을 수로 적은 것입니다. 평균을 다시 평균해도, $f$를 먼저 몇 번 옮긴 뒤 평균해도, $n$이 크면 차이는 $1/n$의 크기입니다.

평균의 길이는 오르내릴 수 있지만, (3)은 그것이 결국 하한 $d$로 다가간다고 말합니다. 길이가 거의 $d$인 평균 하나를 $g$라 합시다. $g$를 $n$번, $m$번 평균한 두 벡터도 길이가 거의 $d$이고, 둘의 중점도 길이가 $d$보다 짧아질 수 없습니다. 길이가 거의 같은 두 벡터의 중점이 그만큼 길다면 두 벡터는 가까워야 합니다. 평행사변형 법칙이 이것을 말해 줍니다. 볼록집합에서 가장 가까운 점을 찾을 때와 같은 생각입니다.

완비성은 끝까지 쓰지 않습니다. 그래서 극한이 될 벡터가 공간에 없어도 "평균들이 서로 가까워진다"는 말은 남습니다.

## 증명

:::idea
(1)은 내적의 계산을 양의 정부호 없이 다시 하는 것이다. (2)는 망원 합과 삼각부등식이다. (3)은 (2)의 (iv)로 $\operatorname{Av}_n f$를 $\operatorname{Av}_n \operatorname{Av}_m f$와 비교한다. (4)는 $g = \operatorname{Av}_N f$일 때 $\operatorname{Av}_n g$와 $\operatorname{Av}_m g$의 중점의 길이가 $d$ 이상임을 보이고 평행사변형 법칙을 쓴다. (5)는 $\langle x, y \rangle - \langle Ux, Uy \rangle$도 준내적이라는 것과 (4)를 쓴다.
:::

:::hint
(1)의 (ii)에서 $c = \langle x, y \rangle$로 두고 모든 실수 $t$에서 $0 \le \lVert x - tcy \rVert^2$인 것을 전개하라. $\lVert y \rVert = 0$인 경우도 이 부등식으로 처리된다.
:::

:::hint
(4)에서 $w = \frac{1}{2}(\operatorname{Av}_n g + \operatorname{Av}_m g)$라 하자. $\lVert w \rVert \ge \lVert \operatorname{Av}_k w \rVert$이고, $k$가 커지면 $\operatorname{Av}_k w$와 $\operatorname{Av}_k f$의 차의 노름은 $0$으로 간다.
:::

:::hint
(5)의 (i)에서 $B(x, y) = \langle x, y \rangle - \langle Ux, Uy \rangle$로 두면 $B(x, x) \ge 0$이다. $B$에 코시–슈바르츠 부등식을 써 보라. $h = \operatorname{Av}_n f$이면 $B(h, h)$는 작다.
:::

:::proof
조건 (i)과 (ii)에서 $\langle z, \alpha x + \beta y \rangle = \overline{\alpha} \langle z, x \rangle + \overline{\beta} \langle z, y \rangle$이다. 켤레의 계산은 [[complex-conjugate|켤레복소수]]의 (1)–(3), 복소수의 절댓값의 계산은 [[modulus-of-complex-number|복소수의 절댓값]]의 (2), (3), (6)이다. $\mathbb{K} = \mathbb{R}$이면 켤레는 아무 일도 하지 않는다. $\lVert x \rVert \ge 0$이고 $\lVert x \rVert^2 = \langle x, x \rangle$이다.

**(1).** (i) $\langle x + y, x + y \rangle = \langle x, x \rangle + \langle x, y \rangle + \langle y, x \rangle + \langle y, y \rangle$이고 $\langle x, y \rangle + \langle y, x \rangle = \langle x, y \rangle + \overline{\langle x, y \rangle} = 2 \operatorname{Re} \langle x, y \rangle$이다. $y$를 $-y$로 바꾸면 둘째 식이다.

(iv) (i)의 두 식을 더한다.

(iii)의 첫째 식은 $\langle \alpha x, \alpha x \rangle = \alpha \overline{\alpha} \langle x, x \rangle = |\alpha|^2 \lVert x \rVert^2$에서 나온다.

(ii) $c = \langle x, y \rangle$라 하자. 실수 $t$에 대하여 $\langle x, tcy \rangle = t \overline{c} c = t|c|^2$이고 $\lVert tcy \rVert^2 = t^2 |c|^2 \lVert y \rVert^2$이므로 (i)에서
$$
0 \le \lVert x \rVert^2 - 2t|c|^2 + t^2 |c|^2 \lVert y \rVert^2
$$
이다. $\lVert y \rVert \ne 0$이면 $t = 1/\lVert y \rVert^2$로 두어 $|c|^2 \le \lVert x \rVert^2 \lVert y \rVert^2$을 얻는다. $\lVert y \rVert = 0$이면 모든 실수 $t$에서 $2t|c|^2 \le \lVert x \rVert^2$이다. $c \ne 0$이면 $t = (\lVert x \rVert^2 + 1)/(2|c|^2)$에서 이 부등식이 어긋나므로 $c = 0$이다.

(iii)의 나머지. $\operatorname{Re} \langle x, y \rangle \le |\langle x, y \rangle| \le \lVert x \rVert\, \lVert y \rVert$이므로 (i)에서 $\lVert x + y \rVert^2 \le (\lVert x \rVert + \lVert y \rVert)^2$이다. 이것이 삼각부등식이다. $x = (x - y) + y$와 $y = (y - x) + x$에 삼각부등식을 쓰고 $\lVert y - x \rVert = \lVert x - y \rVert$를 쓰면 마지막 부등식이 나온다. 삼각부등식을 되풀이하면([[mathematical-induction|수학적 귀납법]]) 유한 합의 노름은 노름의 합 이하이다.

**(2).** $\lVert Ux \rVert \le \lVert x \rVert$를 되풀이하면 $0$ 이상인 모든 정수 $k$에서 $\lVert U^k f \rVert \le \lVert f \rVert$이다. 거듭제곱에 대하여 $U^j \circ U^k = U^{j+k}$이다([[polynomial-of-linear-map-over-a-field|선형사상의 거듭제곱]]의 (1)의 (i)).

(i) $U^k$는 선형이므로 $\operatorname{Av}_n$도 선형이다. $n = 1$이면 합의 항은 $U^0 f = f$ 하나이다. $\lVert \operatorname{Av}_n f \rVert \le \frac{1}{n} \sum_{k=0}^{n-1} \lVert U^k f \rVert \le \lVert f \rVert$이다. $U^j \circ U^k = U^k \circ U^j$이므로 $U$의 거듭제곱의 일차결합끼리는 바꾸어 합성해도 같다.

(ii) 망원 합([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (vi))에 의해 $\sum_{k=0}^{n-1} (U^{k+1} f - U^k f) = U^n f - f$이다. 노름은 $\lVert U^n f \rVert + \lVert f \rVert \le 2 \lVert f \rVert$ 이하이고, (i)에 의해 $U \operatorname{Av}_n f = \operatorname{Av}_n U f$이다.

(iii) $\operatorname{Av}_n U^i f - \operatorname{Av}_n f$는 $0 \le j \le i - 1$에서 $\operatorname{Av}_n U (U^j f) - \operatorname{Av}_n U^j f$를 더한 것이다. (ii)를 $U^j f$에 쓰면 각 항의 노름은 $\frac{2}{n} \lVert U^j f \rVert \le \frac{2}{n} \lVert f \rVert$ 이하이고 항은 $i$개이다. $i = 0$이면 양변이 $0$이다.

(iv) $\operatorname{Av}_n$은 선형이므로 $\operatorname{Av}_n \operatorname{Av}_m f - \operatorname{Av}_n f = \frac{1}{m} \sum_{i=0}^{m-1} (\operatorname{Av}_n U^i f - \operatorname{Av}_n f)$이다. (iii)에 의해 노름은
$$
\frac{1}{m} \sum_{i=0}^{m-1} \frac{2i}{n} \lVert f \rVert = \frac{m - 1}{n} \lVert f \rVert
$$
이하이다. $\sum_{i=0}^{m-1} 2i = m(m - 1)$이기 때문이다.

**(3).** 노름은 $0$ 이상이므로 하한 $d$가 있고([[infimum-exists|하한의 존재]]의 (4)) $d \ge 0$이다. $\varepsilon > 0$이라 하자. $\lVert \operatorname{Av}_m f \rVert < d + \frac{\varepsilon}{2}$인 자연수 $m$이 있다. (2)의 (iv)와 (i)에 의해 모든 자연수 $n$에서
$$
\begin{aligned}
d &\le \lVert \operatorname{Av}_n f \rVert \\
&\le \lVert \operatorname{Av}_n \operatorname{Av}_m f \rVert + \frac{m - 1}{n} \lVert f \rVert \\
&\le \lVert \operatorname{Av}_m f \rVert + \frac{m - 1}{n} \lVert f \rVert
\end{aligned}
$$
이다. $\frac{m - 1}{n} \lVert f \rVert < \frac{\varepsilon}{2}$일 만큼 큰 모든 $n$에서 $d \le \lVert \operatorname{Av}_n f \rVert < d + \varepsilon$이다.

**(4).** (i) $g = \operatorname{Av}_N f$, $a = \operatorname{Av}_n g$, $b = \operatorname{Av}_m g$, $w = \frac{1}{2}(a + b)$로 두자.

먼저 $\lVert w \rVert \ge d$임을 보인다. $k$를 자연수라 하자. (2)의 (iv)를 $\operatorname{Av}_n$과 $g$에, 그리고 $\operatorname{Av}_N$과 $f$에 쓰면
$$
\begin{aligned}
&\lVert \operatorname{Av}_k a - \operatorname{Av}_k f \rVert \\
&\quad \le \lVert \operatorname{Av}_k \operatorname{Av}_n g - \operatorname{Av}_k g \rVert \\
&\qquad + \lVert \operatorname{Av}_k \operatorname{Av}_N f - \operatorname{Av}_k f \rVert \\
&\quad \le \frac{(n - 1) + (N - 1)}{k} \lVert f \rVert
\end{aligned}
$$
이다($\lVert g \rVert \le \lVert f \rVert$). $b$에서도 $n$을 $m$으로 바꾼 부등식이 성립한다. $\operatorname{Av}_k w - \operatorname{Av}_k f$는 두 차의 평균이므로 $C = (n + m + 2N) \lVert f \rVert$로 두면 그 노름은 $C/k$ 이하이다. 따라서
$$
\begin{aligned}
\lVert w \rVert &\ge \lVert \operatorname{Av}_k w \rVert \\
&\ge \lVert \operatorname{Av}_k f \rVert - \frac{C}{k} \ge d - \frac{C}{k}
\end{aligned}
$$
이다. $C$는 $k$와 상관없고 $k$는 아무 자연수이므로 $\lVert w \rVert \ge d$이다.

$\lVert a \rVert$와 $\lVert b \rVert$는 $\lVert g \rVert$ 이하이고 $\lVert a + b \rVert = 2 \lVert w \rVert \ge 2d$이다. 평행사변형 법칙에 의해
$$
\begin{aligned}
&\lVert a - b \rVert^2 \\
&\quad = 2 \lVert a \rVert^2 + 2 \lVert b \rVert^2 - \lVert a + b \rVert^2 \\
&\quad \le 4(d^2 + \delta) - 4d^2 = 4\delta
\end{aligned}
$$
이므로 $\lVert a - b \rVert \le 2\sqrt{\delta}$이다. 끝으로 (2)의 (iv)에 의해 $\lVert \operatorname{Av}_n f - a \rVert \le \frac{N - 1}{n} \lVert f \rVert$이고 $\lVert \operatorname{Av}_m f - b \rVert \le \frac{N - 1}{m} \lVert f \rVert$이다. 세 부등식을 삼각부등식으로 합친다.

(ii) $\delta = \varepsilon^2 / 16$으로 두자. (3)과 [[limit-of-sum-and-product|극한의 연산]]의 (3)에 의해 $\lVert \operatorname{Av}_n f \rVert^2$은 $d^2$으로 수렴하므로 (i)의 $N$이 있다. $2\sqrt{\delta} = \frac{\varepsilon}{2}$이다. $\frac{2(N - 1)}{M} \lVert f \rVert < \frac{\varepsilon}{2}$인 자연수 $M$을 잡으면([[archimedean-property|아르키메데스 성질]]의 (3)) $n, m \ge M$에서 (i)의 오른쪽은 $\varepsilon$보다 작다.

**(5).** (i) 먼저 $i = 1$이라 하고 $h = \operatorname{Av}_n f$라 하자. $x, y \in V$에 대하여
$$
B(x, y) = \langle x, y \rangle - \langle Ux, Uy \rangle
$$
로 두면 $B$는 준내적의 조건 (i), (ii)를 만족하고, $B(x, x) = \lVert x \rVert^2 - \lVert Ux \rVert^2 \ge 0$이므로 (iii)도 만족한다. $B$에 (1)의 (ii)를 쓰면
$$
\begin{aligned}
|B(h, g)|^2 &\le B(h, h)\, B(g, g) \\
&\le \bigl(\lVert h \rVert^2 - \lVert Uh \rVert^2\bigr) \lVert g \rVert^2
\end{aligned}
$$
이다. (2)의 (ii)에 의해 $\lVert h - Uh \rVert \le \frac{2}{n} \lVert f \rVert$이므로
$$
\begin{aligned}
&\lVert h \rVert^2 - \lVert Uh \rVert^2 \\
&\quad = (\lVert h \rVert - \lVert Uh \rVert)(\lVert h \rVert + \lVert Uh \rVert) \\
&\quad \le \lVert h - Uh \rVert \cdot 2 \lVert h \rVert \le \frac{4}{n} \lVert f \rVert^2
\end{aligned}
$$
이고, 따라서 $|B(h, g)| \le \frac{2}{\sqrt{n}} \lVert f \rVert\, \lVert g \rVert$이다. 그런데
$$
\begin{aligned}
&\langle h, Ug \rangle - \langle h, g \rangle \\
&\quad = \langle h - Uh, Ug \rangle - B(h, g)
\end{aligned}
$$
이고 $|\langle h - Uh, Ug \rangle| \le \frac{2}{n} \lVert f \rVert\, \lVert g \rVert \le \frac{2}{\sqrt{n}} \lVert f \rVert\, \lVert g \rVert$이므로 $i = 1$에서 (i)이 성립한다. 일반적인 $i$에서는 이것을 $g$, $Ug$, $\dots$, $U^{i-1} g$에 차례로 쓰고 더한다. $\lVert U^j g \rVert \le \lVert g \rVert$이다. $i = 0$이면 양변이 $0$이다.

(ii) $\varepsilon > 0$이라 하고 $M$을 (4)의 (ii)의 자연수라 하자. (3)에 의해 $\lVert \operatorname{Av}_n f \rVert^2$은 $d^2$으로 수렴하므로, $M$ 이상이고 $\bigl|\lVert \operatorname{Av}_m f \rVert^2 - d^2\bigr| < \varepsilon$인 자연수 $m$이 있다. 이 $m$을 고정하자. $n \ge M$이면
$$
\begin{aligned}
&\bigl|\langle \operatorname{Av}_n f, \operatorname{Av}_m f \rangle - \lVert \operatorname{Av}_m f \rVert^2\bigr| \\
&\quad = |\langle \operatorname{Av}_n f - \operatorname{Av}_m f, \operatorname{Av}_m f \rangle| \\
&\quad \le \varepsilon \lVert f \rVert
\end{aligned}
$$
이다. 또 $\langle \operatorname{Av}_n f, \operatorname{Av}_m f \rangle$는 $0 \le i \le m - 1$에서의 $\langle \operatorname{Av}_n f, U^i f \rangle$의 평균이므로, (i)에 의해 $\langle \operatorname{Av}_n f, f \rangle$와의 차의 절댓값은 $\frac{4m}{\sqrt{n}} \lVert f \rVert^2$ 이하이다. $m$은 고정되어 있으므로 이 수는 충분히 큰 모든 $n$에서 $\varepsilon$보다 작다. 그러므로 충분히 큰 모든 $n$에서 $|\langle \operatorname{Av}_n f, f \rangle - d^2| < \varepsilon(2 + \lVert f \rVert)$이다. $\varepsilon$은 임의의 양수이다.

(iii) (3)과 (ii)에 의해 앞의 두 조건은 모두 $d = 0$과 같다. 셋째 조건은 $i = 0$에서 둘째 조건을 준다. 거꾸로 둘째 조건이 성립하면 (i)을 $g = f$로 써서 셋째 조건을 얻는다.
:::

## 예시와 반례

:::example[세 좌표를 돌리기]
[[standard-inner-product|표준내적]]을 준 $\mathbb{R}^3$에서 $U(x_1, x_2, x_3) = (x_3, x_1, x_2)$이고 $f = (3, 0, 0)$이라 합시다. $U$는 길이를 지킵니다. 평균은 차례로
$$
\begin{gathered}
(3, 0, 0), \quad \bigl(\tfrac{3}{2}, \tfrac{3}{2}, 0\bigr), \\
(1, 1, 1), \quad \bigl(\tfrac{3}{2}, \tfrac{3}{4}, \tfrac{3}{4}\bigr)
\end{gathered}
$$
이고 길이의 제곱은 $9$, $\frac{9}{2}$, $3$, $\frac{27}{8}$입니다. 셋째보다 넷째가 큽니다. 길이가 (3)에서 하한으로 수렴하기는 하지만 줄어들기만 하지는 않습니다. 모든 평균은 좌표의 합이 $3$이므로, $(1, 1, 1)$과의 코시–슈바르츠 부등식에서 길이는 $\sqrt{3}$ 이상입니다. 그래서 $d = \sqrt{3}$이고 $N = 3$에서 이 값을 얻습니다. (4)의 (i)을 $\delta = 0$, $N = 3$, $m = 3k$로 쓰고 $k$를 크게 하면 $\operatorname{Av}_n f$와 $(1, 1, 1)$의 거리가 $\frac{6}{n}$ 이하라는 것이 나옵니다.
:::

:::example[길이가 재지 못하는 방향]
$V = \mathbb{R}^2$에서 $\langle x, y \rangle = x_1 y_1$은 준내적이지만 내적이 아닙니다. $(0, 1)$의 길이가 $0$이기 때문입니다. $U(x_1, x_2) = (x_1, 2x_2)$는 $\lVert Ux \rVert = |x_1| = \lVert x \rVert$를 만족합니다. 평균은
$$
\operatorname{Av}_n f = \Bigl(f_1, \frac{2^n - 1}{n} f_2\Bigr)
$$
입니다. $f_2 \ne 0$이면 둘째 좌표는 한없이 커지지만, 이 준내적으로 잰 두 평균의 차는 늘 $0$입니다. (4)는 준내적이 재는 만큼만 말합니다. 또 첫째 좌표가 $f_1$인 모든 벡터 $h$에서 $\lVert \operatorname{Av}_n f - h \rVert = 0$이므로 "극한"이 하나로 정해지지도 않습니다.
:::

:::counterexample[코시 열이지만 극한이 없는 평균]
$V = C([-1, 1], \mathbb{R})$에 [[normed-space-examples|적분으로 정한 내적]]을 주고, $m(t) = \min\{1, 1 + t\}$일 때 $Ug = mg$로 정합시다. $0 \le m \le 1$이므로 $\lVert Ug \rVert \le \lVert g \rVert$입니다. $f$가 값이 $1$인 상수함수이면 (4)에 의해 $\operatorname{Av}_n f$는 코시 열입니다. 그러나 $V$ 안에는 극한이 없습니다. $\lVert \operatorname{Av}_n f - h \rVert$가 $0$으로 수렴하는 $h \in V$가 있다고 합시다. $[0, 1]$에서 $\operatorname{Av}_n f$의 값은 $1$이므로 $\int_0^1 (h(t) - 1)^2\, dt$는 $\lVert \operatorname{Av}_n f - h \rVert^2$ 이하이고, 따라서 $0$입니다. $h$가 연속이므로 $h(0) = 1$입니다. 한편
$$
\begin{aligned}
\lVert Uh - h \rVert &\le \lVert U(h - \operatorname{Av}_n f) \rVert \\
&\quad + \lVert U \operatorname{Av}_n f - \operatorname{Av}_n f \rVert \\
&\quad + \lVert \operatorname{Av}_n f - h \rVert
\end{aligned}
$$
의 오른쪽은 (2)의 (ii)에 의해 $0$으로 가므로 $Uh = h$, 곧 모든 $t$에서 $(m(t) - 1)h(t) = 0$입니다. $t < 0$이면 $m(t) \ne 1$이므로 $h(t) = 0$이고, $h$가 연속이므로 $h(0) = 0$입니다. 두 결론이 어긋납니다.
:::

## 확인 질문

:::check[(4)의 증명에서 노름이 준내적에서 온다는 것은 어디에 쓰이는가?]
평행사변형 법칙에 쓰입니다. (2)와 (3)은 삼각부등식과 동차성만 쓰므로 내적에서 오지 않는 노름에서도 같은 증명이 통합니다. $\lVert a \rVert$, $\lVert b \rVert$가 거의 $d$이고 중점의 길이가 $d$ 이상일 때 $a$와 $b$가 가깝다는 결론은 평행사변형 법칙에서 나왔습니다. 예를 들어 $\mathbb{R}^2$에서 길이를 $\max\{|x_1|, |x_2|\}$로 재면 $a = (1, 1)$, $b = (1, -1)$은 길이가 $1$이고 중점 $(1, 0)$의 길이도 $1$이지만, 둘의 거리는 $2$입니다.
:::

:::check[$\langle \operatorname{Av}_n f, f \rangle$가 $0$으로 수렴하면 $\langle U^n f, f \rangle$도 $0$으로 수렴하는가?]
그렇지 않습니다. $V = \mathbb{R}$에 곱을 내적으로 주고 $Ux = -x$, $f = 1$로 둡시다. $U^k f = (-1)^k$이므로 $\operatorname{Av}_n f$는 $n$이 짝수이면 $0$, 홀수이면 $\frac{1}{n}$이고 $0$으로 수렴합니다. 그러나 $\langle U^n f, f \rangle = (-1)^n$은 수렴하지 않습니다. 평균은 부호가 엇갈리며 지워지는 것까지 $0$으로 봅니다.
:::
