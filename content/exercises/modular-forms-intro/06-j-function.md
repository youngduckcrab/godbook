---
written_by: Claude
status: reviewed
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.9절 Modular Functions and Complex Multiplication, Exercise 3.32 의 3, p.27; 3.10절 Derivatives of Modular Forms, Lemma 3.40, p.30 (j 의 도함수와 E₁₄/Δ, 그 상수항)"
added: 2026-12-23
---

:::exercise[E₁₀ 과 E₁₄ 의 여섯제곱]
다음 두 함수를 $\mathsf{j}$의 다항식으로 나타내고, 그 차수를 구하여라.

1. $\mathbf{E}_{10}^6/\mathbf{\Delta}^5$
2. $\mathbf{E}_{14}^6/\mathbf{\Delta}^7$
:::

:::solution
[[j-function|j-함수]]의 정의와 (3)에 의해 $\mathbf{E}_4^3 = \mathsf{j}\,\mathbf{\Delta}$이고 $\mathbf{E}_6^2 = (\mathsf{j} - 1728)\,\mathbf{\Delta}$이다.

1. [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (6)에 의해 $\mathbf{E}_{10} = \mathbf{E}_4\mathbf{E}_6$이므로
   $$
   \begin{aligned}
   \mathbf{E}_{10}^6 &= (\mathbf{E}_4^3)^2\,(\mathbf{E}_6^2)^3 \\
   &= \mathsf{j}^2(\mathsf{j} - 1728)^3\,\mathbf{\Delta}^5
   \end{aligned}
   $$
   이다. 구하는 함수는 $\mathsf{j}^2(\mathsf{j} - 1728)^3$이고 $\mathsf{j}$의 $5$차 다항식이다.
2. 같은 (6)에 의해 $\mathbf{E}_{14} = \mathbf{E}_4^2\mathbf{E}_6$이므로
   $$
   \begin{aligned}
   \mathbf{E}_{14}^6 &= (\mathbf{E}_4^3)^4\,(\mathbf{E}_6^2)^3 \\
   &= \mathsf{j}^4(\mathsf{j} - 1728)^3\,\mathbf{\Delta}^7
   \end{aligned}
   $$
   이다. 구하는 함수는 $\mathsf{j}^4(\mathsf{j} - 1728)^3$이고 $\mathsf{j}$의 $7$차 다항식이다.

차수는 분모의 $\mathbf{\Delta}$의 지수와 같다. 분자의 상수항이 $1$이고 $\operatorname{ord}_\infty(\mathbf{\Delta}^m) = m$이기 때문이다([[invariant-functions-are-polynomials-in-j|불변인 정칙함수와 j 의 다항식]]의 (2)).
:::

:::exercise[두 점에서의 값으로 정하는 불변 함수]
정칙함수 $h : \mathfrak{H} \to \mathbb{C}$에 대하여 다음 조건을 생각한다. $m$은 $0$ 이상인 정수이고 $q = \exp(2\pi i z)$이다.

- (가) 모든 $\gamma \in SL_2(\mathbb{Z})$와 $z \in \mathfrak{H}$에서 $h(\gamma \cdot z) = h(z)$이다.
- (나) $z$에서의 값이 $q^m h(z)$인 함수는 $\infty$에서 유계이다.
- (다) $h(i) = 0$이고 $h(\rho) = 1$이다.

1. $m = 0$이면 세 조건을 모두 만족하는 $h$가 없음을 보여라.
2. $m = 1$이면 그런 $h$가 하나뿐임을 보이고, $h$를 $\mathbf{E}_6$과 $\mathbf{\Delta}$로 나타내어라.
3. $m = 2$이면 그런 $h$를 모두 구하여라.
:::

:::solution
[[invariant-functions-are-polynomials-in-j|불변인 정칙함수와 j 의 다항식]]의 (1)과 (4)에 의해, (가)와 (나)를 만족하는 정칙함수는 영함수이거나 차수가 $m$ 이하인 복소 다항함수 $P$로 쓴 $P \circ \mathsf{j}$와 같은 것이고 $P$는 하나로 정해진다. $\mathsf{j}(i) = 1728$, $\mathsf{j}(\rho) = 0$이므로([[j-function|j-함수]]의 (3)) (다)는 $P(1728) = 0$, $P(0) = 1$이라는 말이다.

1. $m = 0$이면 $P$는 상수함수이므로 $P(1728) = P(0)$이다. 그래서 (다)가 성립할 수 없다.
2. $m = 1$이면 $P(w) = \alpha w + \beta$이고, $\beta = 1$, $1728\alpha + 1 = 0$이다. 따라서 $P(w) = 1 - \frac{w}{1728}$ 하나뿐이고
   $$
   h = -\frac{\mathsf{j} - 1728}{1728} = -\frac{\mathbf{E}_6^2}{1728\,\mathbf{\Delta}}
   $$
   이다.
3. $m = 2$라 하고 $P_1(w) = 1 - \frac{w}{1728}$이라 하자. $P(w) - P_1(w)$는 $0$과 $1728$에서 $0$이고 $w^2$보다 높은 차수의 항이 없다. $P$의 $w^2$의 계수를 $\alpha$라 하면 $P(w) - P_1(w) - \alpha\,w(w - 1728)$은 $w$의 계수와 상수항만 남는 다항함수이고 서로 다른 두 점 $0$, $1728$에서 $0$이므로 영함수이다. 거꾸로 이 꼴의 $P$는 모두 두 조건을 만족한다. 그러므로 구하는 함수는 복소수 $\alpha$마다 하나씩 있는
   $$
   h = 1 - \frac{\mathsf{j}}{1728} + \alpha\,\mathsf{j}\,(\mathsf{j} - 1728)
   $$
   이다. $\alpha = 0$이면 2번의 함수이다.
:::

:::exercise[𝗃 의 다항식이 한 값을 갖는 궤도의 수]
$m$이 자연수이고 $P$가 차수 $m$인 복소 다항함수라 하자.

1. 모든 복소수 $c$에서 집합 $\{z \in \mathfrak{H} : P(\mathsf{j}(z)) = c\}$가 $SL_2(\mathbb{Z})$의 작용의 궤도 $r$개의 합집합이고 $1 \le r \le m$임을 보여라.
2. $r = 1$인 예와 $r = m$인 예를 하나씩 들어라.
3. $P(w) = w(w - 1728)$일 때 $r = 1$인 $c$를 모두 구하여라.
:::

:::solution
1. 값이 $P(w) - c$인 함수는 차수가 $m$인 복소 다항함수이다. [[complex-factor-theorem|복소 인수 정리와 인수분해]]의 (4)와 (5)에 의해 그 근 전체의 집합은 길이 $m$인 복소수의 열의 값 전체이므로, 근의 개수 $r$은 $1$ 이상 $m$ 이하이다. 서로 다른 근을 $w_1, \dots, w_r$이라 하면 $P(\mathsf{j}(z)) = c$인 것은 정확히 $\mathsf{j}(z)$가 $w_1, \dots, w_r$ 가운데 하나일 때이다. [[j-function-is-bijective-on-orbits|j-함수는 궤도를 하나씩 가른다]]의 (3)에 의해 $\{z : \mathsf{j}(z) = w_t\}$는 궤도 하나이고, $w_t$가 다르면 다른 궤도이다.
2. $P(w) = w^m$, $c = 0$이면 근은 $0$ 하나이므로 $r = 1$이다. $P(w) = (w - 1)(w - 2) \cdots (w - m)$, $c = 0$이면 근은 $1, 2, \dots, m$이므로 $r = m$이다.
3. $w(w - 1728) = (w - 864)^2 - 864^2$이다. $c + 864^2 = 0$이면 근은 $864$ 하나이다. $c + 864^2 \ne 0$이면 이 수의 두 제곱근 $s$와 $-s$가 서로 다르므로 근은 $864 + s$와 $864 - s$ 둘이다. 따라서 구하는 $c$는 $-864^2 = -746496$ 하나뿐이다.

1번에서 특히 $r \ge 1$이므로 $P \circ \mathsf{j}$는 모든 복소수를 값으로 갖는다. 불변이고 $q^m h$ 꼴의 조건을 만족하는 정칙함수는, 상수함수가 아니면 빠뜨리는 값이 없다.
:::

:::exercise[직선 위에서 움직이는 j 의 값]
양의 실수 $t$에 대하여 $z_t = \frac{1}{2} + it$라 하자. $\mathsf{j}(z_t)$는 실수이다([[j-function|j-함수]]의 (4)).

1. $w_t = \dfrac{z_t}{1 - z_t}$가 $z_t$와 $SL_2(\mathbb{Z})$-동치이고 $|w_t| = 1$임을 보여라.
2. $\mathsf{j}(z_{1/(4t)}) = \mathsf{j}(z_t)$임을 보여라.
3. $\mathsf{j}(z_t) \le 1728$이고, 등호가 성립하는 $t$는 $\frac{1}{2}$뿐임을 보여라.
4. $c$가 $1728$보다 작은 실수이면 $\mathsf{j}(z_t) = c$인 양의 실수 $t$가 정확히 둘임을 보여라.
:::

:::solution
1. 행렬 $\begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix}$은 $SL_2(\mathbb{Z})$의 원소이고 $z_t$를 $\frac{z_t}{-z_t + 1} = w_t$로 옮긴다. $1 - z_t = \frac{1}{2} - it = \overline{z_t}$이므로 $|w_t| = 1$이다. 셈하면
   $$
   \begin{aligned}
   w_t &= \frac{(1 + 2it)^2}{1 + 4t^2} \\
   &= \frac{1 - 4t^2}{1 + 4t^2} + \frac{4t}{1 + 4t^2}\,i
   \end{aligned}
   $$
   이다.
2. 1번의 식에서 $t$를 $\frac{1}{4t}$로 바꾸고 분자와 분모에 $4t^2$을 곱하면
   $$
   \begin{aligned}
   w_{1/(4t)} &= \frac{4t^2 - 1}{4t^2 + 1} + \frac{4t}{4t^2 + 1}\,i \\
   &= -\overline{w_t}
   \end{aligned}
   $$
   이다. $|w_t| = 1$이므로 $-\overline{w_t} = -1/w_t$이고, 이것은 $w_t$와 동치이다. j-함수의 (1)에 의해 $\mathsf{j}(z_{1/(4t)}) = \mathsf{j}(w_{1/(4t)}) = \mathsf{j}(w_t) = \mathsf{j}(z_t)$이다.
3. 먼저 $t \ge \frac{1}{2}$인 경우를 본다. [[j-function-is-bijective-on-orbits|j-함수는 궤도를 하나씩 가른다]]의 (5)의 $C_2$와 $C_3$을 쓴다.

   $\frac{1}{2} \le t \le \frac{\sqrt{3}}{2}$이면 $x = \frac{4t^2 - 1}{4t^2 + 1} = 1 - \frac{2}{4t^2 + 1}$은 $t$가 커질 때 커지며 $0$에서 $\frac{1}{2}$까지의 모든 값을 한 번씩 가진다. $w_t$의 허수부는 양수이고 $|w_t| = 1$이므로 $w_t = -x + \sqrt{1 - x^2}\,i$이고, $t$에 $w_t$를 대응시키면 이 구간에서 $C_2$로의 전단사이다. 따라서 $\mathsf{j}(z_t) = \mathsf{j}(w_t)$는 이 구간에서 $0$ 이상 $1728$ 이하인 실수를 한 번씩 가진다. $t = \frac{1}{2}$이면 $w_t = i$이고 값은 $1728$이다.

   $t \ge \frac{\sqrt{3}}{2}$이면 $z_t - 1 = -\frac{1}{2} + it$는 $C_3$의 점이고 $\mathsf{j}(z_t) = \mathsf{j}(z_t - 1)$이다. 이 구간에서 $\mathsf{j}(z_t)$는 $0$ 이하인 실수를 한 번씩 가진다. $t = \frac{\sqrt{3}}{2}$이면 $z_t - 1 = \rho$이고 값은 $0$이다.

   두 구간을 합치면, $t \ge \frac{1}{2}$에서 $\mathsf{j}(z_t)$는 $1728$ 이하인 실수를 한 번씩 가지고 $1728$은 $t = \frac{1}{2}$에서만 가진다. $0 < t < \frac{1}{2}$이면 $\frac{1}{4t} > \frac{1}{2}$이므로 2번에 의해 $\mathsf{j}(z_t) < 1728$이다.
4. 3번에 의해 $\mathsf{j}(z_t) = c$인 $t \ge \frac{1}{2}$이 하나뿐이고, $c \ne 1728$이므로 그 $t$는 $\frac{1}{2}$보다 크다. $t$에 $\frac{1}{4t}$를 대응시키는 함수는 $\frac{1}{2}$보다 큰 실수 전체에서 $0$과 $\frac{1}{2}$ 사이의 실수 전체로의 전단사이므로, 2번에 의해 $0 < t < \frac{1}{2}$에서도 하나뿐이다.
:::

:::exercise[계수가 실수인 무게 12 의 형식의 영점]
실수 $\lambda$에 대하여 $f_\lambda = \mathbf{E}_4^3 + \lambda\,\mathbf{E}_6^2$이라 하고, $C_1$, $C_2$, $C_3$은 [[j-function-is-bijective-on-orbits|j-함수는 궤도를 하나씩 가른다]]의 (5)의 집합이라 하자.

1. $\lambda = -1$이면 $f_\lambda$가 $\mathfrak{H}$에 영점을 갖지 않음을 보여라.
2. $\lambda \ne -1$이면 $f_\lambda$의 영점 전체의 집합이 궤도 하나 $\{z \in \mathfrak{H} : \mathsf{j}(z) = c\}$임을 보이고 $c$를 $\lambda$로 나타내어라.
3. $\lambda < -1$이면 $C_1$에, $-1 < \lambda < 0$이면 $C_3$에, $\lambda > 0$이면 $C_2$에 $f_\lambda$의 영점이 정확히 하나 있음을 보여라. $\lambda = 0$이면 어떠한가?
4. $t$가 $1$보다 큰 실수이면 $f_\lambda(it) = 0$인 실수 $\lambda$가 정확히 하나 있고 $\lambda < -1$임을 보여라. $t = 1$이면 어떠한가?
:::

:::solution
[[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (1)에 의해 $\mathbf{E}_6^2 = \mathbf{E}_4^3 - 1728\,\mathbf{\Delta}$이므로
$$
f_\lambda = (1 + \lambda)\,\mathbf{E}_4^3 - 1728\lambda\,\mathbf{\Delta}
$$
이다.

1. $\lambda = -1$이면 $f_\lambda = 1728\,\mathbf{\Delta}$이고 $\mathbf{\Delta}$는 영점을 갖지 않는다.
2. $c = \dfrac{1728\lambda}{1 + \lambda}$로 두면 $f_\lambda = (1 + \lambda)(\mathbf{E}_4^3 - c\,\mathbf{\Delta})$이다. [[multiplicity-of-j|j − c 의 영점의 중복도]]의 (3)에 의해 그 영점 전체의 집합은 궤도 $\{z : \mathsf{j}(z) = c\}$이다.
3. $c = 1728 - \dfrac{1728}{1 + \lambda}$이다. $\lambda < -1$이면 $1 + \lambda < 0$이므로 $c > 1728$이다. $-1 < \lambda < 0$이면 $0 < 1 + \lambda < 1$이므로 $c < 0$이다. $\lambda > 0$이면 $1 + \lambda > 1$이므로 $0 < c < 1728$이다. 앞의 (5)에 의해 $\mathsf{j}$는 $C_1$, $C_2$, $C_3$을 차례로 $1728$ 이상, $0$ 이상 $1728$ 이하, $0$ 이하인 실수 전체로 일대일로 옮기므로, 각 경우에 말한 집합에 $\mathsf{j}(z) = c$인 점이 정확히 하나 있다. $\lambda = 0$이면 $f_\lambda = \mathbf{E}_4^3$이고 $c = 0$이며, 영점은 $\rho$의 궤도이다. $\rho$는 $C_2$와 $C_3$에 모두 드는 점이다.
4. $c_0 = \mathsf{j}(it)$라 하자. $it \in C_1$이고 $it \ne i$이므로 $c_0 > 1728$이다. $\lambda = -1$이면 영점이 없고, $\lambda \ne -1$이면 2번에 의해 $f_\lambda(it) = 0$인 것은 정확히 $\frac{1728\lambda}{1 + \lambda} = c_0$일 때이다. 이것은 $(1728 - c_0)\lambda = c_0$과 같은 말이고, 풀면
   $$
   \begin{aligned}
   \lambda &= \frac{c_0}{1728 - c_0} \\
   &= -1 - \frac{1728}{c_0 - 1728}
   \end{aligned}
   $$
   하나뿐이며 $-1$보다 작다. $t = 1$이면 $\mathbf{E}_6(i) = 0$이고 $\mathbf{E}_4(i) \ne 0$이므로([[zeros-of-e4-and-e6|E₄, E₆ 의 영점과 특별한 값]]의 (4)) $f_\lambda(i) = \mathbf{E}_4(i)^3 \ne 0$이고, 그런 $\lambda$가 없다.
:::

:::exercise[모든 궤도에서 차수가 같은 두 형식]
$k$, $l$이 정수이고 $f \in \mathbf{M}_k$와 $g \in \mathbf{M}_l$이 영함수가 아니며, 모든 $z \in \mathfrak{H}$에서 $\operatorname{ord}_z(f) = \operatorname{ord}_z(g)$라 하자.

1. $k - l$이 $12$의 배수임을 보여라.
2. $k = l$이면 $f = cg$인 복소수 $c \ne 0$이 있음을 보여라.
3. $k \ge l$이고 $m = \frac{k - l}{12}$이면 $f = c\,\mathbf{\Delta}^m g$인 복소수 $c \ne 0$이 있음을 보여라.
:::

:::solution
1. [[valence-formula|영점의 개수 공식]]의 (1)을 $f$와 $g$에 쓰고 빼면, 궤도에 걸친 두 합이 같으므로
   $$
   \operatorname{ord}_\infty(f) - \operatorname{ord}_\infty(g) = \frac{k - l}{12}
   $$
   이다. 왼쪽은 정수이다.
2. $k = l$이면 1번에서 $\operatorname{ord}_\infty(f) = \operatorname{ord}_\infty(g)$이다. $g$가 영함수가 아니므로 $g(w) \ne 0$인 $w \in \mathfrak{H}$가 있고, $\operatorname{ord}_w(f) = \operatorname{ord}_w(g) = 0$이므로 $f(w) \ne 0$이다. $c = \frac{f(w)}{g(w)}$, $h = f - cg \in \mathbf{M}_k$라 하자. $c \ne 0$이고 $h(w) = 0$이다.

   $h$가 영함수가 아니라고 하자. $z_0 \in \mathfrak{H}$이고 $a = \operatorname{ord}_{z_0}(f) = \operatorname{ord}_{z_0}(g) \ge 1$이면, [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (1)에 의해 $f$와 $g$는 모두 $(z - z_0)^a$과 정칙함수의 곱이고 $h$도 그러하다. 그래서 $\operatorname{ord}_{z_0}(h) \ge a$이다. $a = 0$이면 이 부등식은 저절로 성립한다. 또 $f$와 $g$의 계수가 $0$인 처음 자리에서는 $h$의 계수도 $0$이므로 $\operatorname{ord}_\infty(h) \ge \operatorname{ord}_\infty(f)$이다. 그런데 $w$에서는 $\operatorname{ord}_w(h) \ge 1 > 0 = \operatorname{ord}_w(f)$이다. 따라서
   $$
   \begin{aligned}
   &\operatorname{ord}_\infty(h) + \sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(h)}{e_{\mathcal{O}}} \\
   &\quad > \operatorname{ord}_\infty(f) + \sum_{\mathcal{O}} \frac{\operatorname{ord}_{\mathcal{O}}(f)}{e_{\mathcal{O}}}
   \end{aligned}
   $$
   이다. 영점의 개수 공식에 의해 양변은 모두 $\frac{k}{12}$이므로 모순이다. 그러므로 $h$는 영함수이고 $f = cg$이다.
3. $\mathbf{\Delta}^m g$는 무게가 $12m + l = k$인 모듈러 형식이고 영함수가 아니다. $\mathbf{\Delta}^m$은 영점을 갖지 않으므로 [[zeros-of-modular-forms-along-orbits|모듈러 형식의 영점과 궤도]]의 (2)에 의해 모든 $z$에서 $\operatorname{ord}_z(\mathbf{\Delta}^m g) = \operatorname{ord}_z(g) = \operatorname{ord}_z(f)$이다. 2번을 $f$와 $\mathbf{\Delta}^m g$에 쓴다.

모듈러 형식은 영점의 자리와 중복도를 알면 $\mathbf{\Delta}$의 거듭제곱과 상수배를 빼고 정해진다.
:::

:::exercise[무게 2 의 등식과 E₁₄/Δ]
정칙함수 $h : \mathfrak{H} \to \mathbb{C}$가 모든 $z \in \mathfrak{H}$에서 $h(z + 1) = h(z)$, $h(-1/z) = z^2 h(z)$라 하자. $q = \exp(2\pi i z)$이다.

1. $z$에서의 값이 $q\,h(z)$인 함수가 $\infty$에서 유계이면 $h = c\,\dfrac{\mathbf{E}_{14}}{\mathbf{\Delta}}$인 복소수 $c$가 있음을 보여라.
2. $\mathbf{M}_2 = \{0\}$이라는 정리에서 "$\infty$에서 유계"라는 조건을 빼면 정리가 성립하지 않음을 보여라.
3. $\mathbf{D}\mathsf{j} = -\dfrac{\mathbf{E}_{14}}{\mathbf{\Delta}}$임을 보여라.
4. $z$에서의 값이 $q\,\dfrac{\mathbf{E}_{14}(z)}{\mathbf{\Delta}(z)}$인 함수의 $q$-전개에서 $q$의 계수가 $0$임을 보여라.
:::

:::solution
1. $g = \mathbf{\Delta}h$라 하자. $g$는 정칙함수이고 $g(z + 1) = g(z)$, $g(-1/z) = z^{12}\mathbf{\Delta}(z) \cdot z^2 h(z) = z^{14}g(z)$이다. [[modular-discriminant|모듈러 판별식]]의 (2)에 의해 $\mathbf{\Delta}(z) = q\,V(z)$이고 $V$는 $\infty$에서 유계이므로 $g(z) = V(z) \cdot q\,h(z)$도 $\infty$에서 유계이다. 따라서 $g \in \mathbf{M}_{14}$이고, [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (5)에 의해 $g = c\,\mathbf{E}_{14}$이다.
2. $h = \mathbf{E}_{14}/\mathbf{\Delta}$는 정칙함수이고, $\mathbf{E}_{14} \in \mathbf{M}_{14}$, $\mathbf{\Delta} \in \mathbf{M}_{12}$이므로 무게 $2$의 두 등식을 만족하며, 영함수가 아니다. 실제로 $\infty$에서 유계가 아니다. $\mathbf{\Delta}h = \mathbf{E}_{14}$에서 $\operatorname{Im} z$가 커질 때 $\mathbf{\Delta}(z)$는 $0$에, $\mathbf{E}_{14}(z)$는 $1$에 다가가기 때문이다([[q-expansion|주기함수의 q-전개]]의 (6)의 (iii)).
3. $\mathsf{j}\,\mathbf{\Delta} = \mathbf{E}_4^3$의 양변에 $\mathbf{D}$를 적용하고 모듈러 판별식의 (3) $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$를 쓰면
   $$
   \begin{aligned}
   (\mathbf{D}\mathsf{j})\,\mathbf{\Delta} &= \mathbf{D}(\mathbf{E}_4^3) - \mathsf{j}\,\mathbf{E}_2\mathbf{\Delta} \\
   &= \mathbf{D}(\mathbf{E}_4^3) - \mathbf{E}_2\mathbf{E}_4^3
   \end{aligned}
   $$
   이다. [[ramanujan-differential-identities|라마누잔의 미분 항등식]]의 (1)에 $k = 12$, $f = \mathbf{E}_4^3$을 넣으면 오른쪽은 상수항이 $-1$인 $\mathbf{M}_{14}$의 원소이다. 작은 무게의 모듈러 형식의 (5)에 의해 이것은 $-\mathbf{E}_{14}$이다.
4. $z$에서의 값이 $q\,\mathsf{j}(z)$인 함수를 $J$라 하면 [[j-function|j-함수]]의 (2)에 의해 $J$는 $q$-전개를 갖고 그 계수 $b_0, b_1, \dots$에서 $b_0 = 1$이다. $z$에서의 값이 $q$인 함수를 $\mathbf{D}$로 미분하면 $q$ 자신이므로 $\mathbf{D}J = J + q\,\mathbf{D}\mathsf{j}$이다. 따라서 $q\,\mathbf{D}\mathsf{j} = \mathbf{D}J - J$의 $q^n$의 계수는 $(n - 1)b_n$이고, $n = 1$이면 $0$이다. 3번에 의해 문제의 함수는 $-q\,\mathbf{D}\mathsf{j}$이므로 그 $q$의 계수도 $0$이다.

직접 셈해도 같다. $\mathbf{E}_{14}$의 $q$의 계수는 $-24$이고 $\boldsymbol{\tau}(2) = -24$이므로, $\frac{\mathbf{E}_{14}}{\mathbf{\Delta}}$를 $q^{-1}$부터 펼치면 상수항은 $-24 + 24 = 0$이다.
:::
