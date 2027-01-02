---
title: 쌍안정 방정식의 소멸과 퍼짐
title_en: Extinction and Propagation for Bistable Reactions
aliases: [쌍안정형의 문턱 현상, 소멸과 퍼짐, 알리 효과와 침입의 성패, threshold phenomena, extinction versus propagation, ignition and extinction, critical nucleus]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35B40", "35B35"]
level: grad
summary: "쌍안정형에서는 처음 값이 낮거나 총량이 적으면 해가 0 으로 사라지고, F(1) > 0 이며 충분히 넓고 높으면 진행파의 빠르기로 퍼진다. 처음 값을 연속으로 키우는 가족에는 소멸하는 구간과 퍼지는 구간이 양쪽 끝에 있고, 둘은 서로 닿지 않는다. F(1) < 0 이면 콤팩트 받침의 처음 값은 모두 사라진다."
requires: [moving-subsolutions-from-the-phase-plane, spreading-speed-of-compactly-supported-data, types-of-scalar-reaction-terms, unique-speed-of-bistable-waves, explicit-travelling-fronts, mild-solutions-of-reaction-diffusion-equations, initial-value-problem-on-rn, spatially-homogeneous-solutions, steady-states-on-the-line]
proof: full
sources:
  - ref: muratov-zhong-threshold-phenomena
    loc: "1절 (pp.1–3), 3절 (3.1), (3.2)와 그 뒤의 문단 (p.9), Proposition 3.1 (p.10), Theorem 3 과 그 증명 (pp.21–23)"
    checked: original
    note: "소멸과 퍼짐이라는 두 결말, 처음 값을 한 매개변수로 키우는 가족이 이 자리들에 있다. 출처는 적분의 부호가 반대이고 f′(0) < 0 이면 모든 처음 값에서 소멸한다고 p.9 에서 간단한 까닭과 함께 적으며, (5)가 이에 해당한다. 출처는 n = 1 이고 처음 값이 제곱적분가능한 대칭 감소 함수인 가족에서, 퍼지는 것이 있으면 문턱이 매개변수의 값 하나뿐임을 보인다. 여기서는 그 결과를 증명하지 않는다. 해의 값이 한 시각에 문턱보다 작아지는 것이 소멸의 필요충분조건이라는 (1)의 판정과, 소멸하는 매개변수와 퍼지는 매개변수가 각각 열린 구간을 이룬다는 (4)의 논증은 Theorem 3 의 증명의 앞부분(p.22)에도 있다. 출처는 퍼지는 쪽이 열려 있다는 것을 에너지로 보이고, 여기서는 (3)으로 보인다. 예시 '서 있는 혹은 어느 쪽도 아니다'의 혹은 Proposition 3.1 의 정상해이다. 출처의 에너지의 퍼텐셜은 F 에 음의 부호를 붙인 것이다. (1)–(5)의 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f$는 문턱이 $a$인 [[types-of-scalar-reaction-terms|쌍안정형]]이며 $F(1) = \int_0^1 f$이다. 연속함수 $u_0 : \mathbb{R}^n \to [0, 1]$이 처음 값인 $\partial_tu = \operatorname{lap} u + f(u)$의 해 $u : \mathbb{R}^n \times [0, \infty) \to [0, 1]$은 [[moving-subsolutions-from-the-phase-plane|위상평면에서 만드는 움직이는 아랫해]]의 것이다.

$t \to \infty$일 때 $\sup_x u(x, t) \to 0$이면 $u$가 **소멸한다**(extinction)고 하고, $u(\cdot, t)$가 콤팩트 집합마다 고르게 $1$로 가면 $u$가 **퍼진다**(propagation)고 한다. 둘이 함께 일어날 수는 없다.

1. (**낮으면 소멸한다**) $0 < M < a$이고 어떤 $t_0 \ge 0$에서 모든 $x$에 대하여 $u(x, t_0) \le M$이라 하자. $\eta = \inf_{0 < s \le M} \frac{-f(s)}{s}$는 양수이고, $t \ge 0$에서
   $$
   u(x, t_0 + t) \le Me^{-\eta t}
   $$
   이다. 따라서 $u$가 소멸하는 것은 정확히 $\sup_x u(x, t_0) < a$인 $t_0 \ge 0$이 있을 때이다.
2. (**적으면 소멸한다**) $K = \sup_{0 < s \le 1} \frac{f(s)}{s}$는 양수이다. $u_0$의 받침이 콤팩트이고
   $$
   \int_{\mathbb{R}^n} u_0 < a\Bigl(\frac{2\pi n}{eK}\Bigr)^{n/2}
   $$
   이면 $u$는 소멸한다.
3. (**넓고 높으면 퍼진다**) $F(1) > 0$이고 $c^* > 0$이 [[unique-speed-of-bistable-waves|하나뿐인 빠르기]]라 하자. $n$과 $f$만으로 정해지는 $m \in (a, 1)$과 $\rho > 0$이 있어, $u$가 퍼지는 것은 정확히 어떤 $t_0 \ge 0$과 $y \in \mathbb{R}^n$에 대하여 $\lVert x - y \rVert \le \rho$인 모든 $x$에서 $u(x, t_0) \ge m$일 때이다. 퍼지면 $0 \le c < c^*$인 모든 $c$에서 $\inf_{\lVert x \rVert \le ct} u(x, t) \to 1$이고, $u_0$의 받침이 콤팩트이면 [[spreading-speed-of-compactly-supported-data|퍼짐의 빠르기]]는 $c^*$이다.
4. (**처음 값을 키우는 가족**) $F(1) > 0$이라 하자. $0 \le \sigma \le 1$인 $\sigma$마다 연속인 처음 값 $u_0^\sigma : \mathbb{R}^n \to [0, 1]$이 있고 해를 $u^\sigma$라 하자. $\sigma \le \sigma'$이면 $u_0^\sigma \le u_0^{\sigma'}$이고, $\sigma' \to \sigma$이면 $\sup_x |u_0^{\sigma'}(x) - u_0^\sigma(x)| \to 0$이며, $u^0$은 소멸하고 $u^1$은 퍼진다고 하자. 그러면
   $$
   0 < \sigma_1 \le \sigma_2 < 1
   $$
   인 $\sigma_1$, $\sigma_2$가 있어, $u^\sigma$가 소멸하는 것은 정확히 $\sigma < \sigma_1$일 때이고 퍼지는 것은 정확히 $\sigma > \sigma_2$일 때이다. $\sigma_1 \le \sigma \le \sigma_2$이면 $u^\sigma$는 소멸하지도 퍼지지도 않으며, 모든 $t \ge 0$에서 $\sup_x u^\sigma(x, t) \ge a$이다.
5. (**적분이 음수이면 언제나 소멸한다**) $F(1) < 0$이고 $u_0$의 받침이 콤팩트이면 $u$는 소멸한다.
:::

:::english
Let $n$ be a natural number, let $f$ be bistable with threshold $a$, and let $F(1) = \int_0^1 f$. The solution $u : \mathbb{R}^n \times [0, \infty) \to [0, 1]$ of $\partial_tu = \operatorname{lap} u + f(u)$ with continuous initial value $u_0 : \mathbb{R}^n \to [0, 1]$ is that of the item on moving subsolutions from the phase plane.

If $\sup_x u(x, t) \to 0$ as $t \to \infty$ we speak of **extinction**; if $u(\cdot, t) \to 1$ uniformly on compact sets we speak of **propagation**. The two cannot occur together.

1. (**Low data die out**) Let $0 < M < a$ and suppose $u(x, t_0) \le M$ for all $x$ at some $t_0 \ge 0$. Then $\eta = \inf_{0 < s \le M}(-f(s)/s)$ is positive and $u(x, t_0 + t) \le Me^{-\eta t}$ for $t \ge 0$. Hence extinction occurs exactly when $\sup_x u(x, t_0) < a$ for some $t_0 \ge 0$.
2. (**Small data die out**) $K = \sup_{0 < s \le 1} f(s)/s$ is positive. If $u_0$ has compact support and $\int_{\mathbb{R}^n} u_0 < a\bigl(\frac{2\pi n}{eK}\bigr)^{n/2}$, then $u$ becomes extinct.
3. (**Wide and high data propagate**) Let $F(1) > 0$ and let $c^* > 0$ be the unique speed. There are $m \in (a, 1)$ and $\rho > 0$, depending only on $n$ and $f$, such that $u$ propagates exactly when for some $t_0 \ge 0$ and $y \in \mathbb{R}^n$ we have $u(x, t_0) \ge m$ whenever $\lVert x - y \rVert \le \rho$. If it propagates, then $\inf_{\lVert x \rVert \le ct} u(x, t) \to 1$ for every $c$ with $0 \le c < c^*$, and if $u_0$ has compact support the spreading speed is $c^*$.
4. (**An increasing family of data**) Let $F(1) > 0$. For each $\sigma$ with $0 \le \sigma \le 1$ let $u_0^\sigma : \mathbb{R}^n \to [0, 1]$ be a continuous initial value with solution $u^\sigma$. Suppose $u_0^\sigma \le u_0^{\sigma'}$ for $\sigma \le \sigma'$, $\sup_x |u_0^{\sigma'}(x) - u_0^\sigma(x)| \to 0$ as $\sigma' \to \sigma$, $u^0$ becomes extinct and $u^1$ propagates. Then there are $0 < \sigma_1 \le \sigma_2 < 1$ such that $u^\sigma$ becomes extinct exactly for $\sigma < \sigma_1$ and propagates exactly for $\sigma > \sigma_2$. For $\sigma_1 \le \sigma \le \sigma_2$ neither happens, and $\sup_x u^\sigma(x, t) \ge a$ for all $t \ge 0$.
5. (**With a negative integral extinction is certain**) If $F(1) < 0$ and $u_0$ has compact support, then $u$ becomes extinct.
:::

## 직관

젖은 장작에 불을 붙이는 일과 비슷합니다. 성냥 하나의 불꽃은 열이 주위로 빠져나가 꺼지고, 충분히 크고 뜨거운 불은 옆의 장작까지 말려 가며 번집니다. 쌍안정형에서 $a$보다 낮은 값은 혼자 두면 $0$으로 내려가고 $a$보다 높은 값은 $1$로 올라갑니다. 확산은 높은 곳의 값을 낮은 곳으로 나눠 줍니다.

그래서 결과는 높이 하나로 정해지지 않습니다. 가운데가 $1$까지 올라가 있어도 좁으면 확산이 금세 $a$ 밑으로 낮추어 버립니다((2)). 넓으면 가운데가 낮아지기 전에 둘레를 끌어올립니다((3)).

처음 값을 조금씩 키우면 어딘가에서 소멸이 끝나고 어딘가에서 퍼짐이 시작됩니다. 소멸은 어느 한 시각에 전체가 $a$ 밑으로 내려왔다는 사실로 알 수 있고, 퍼짐은 어느 한 시각에 정해진 공 위에서 $m$을 넘었다는 사실로 알 수 있습니다. 둘 다 유한한 시각에 확인되는 일이므로 처음 값을 아주 조금 바꾸어도 그대로입니다. 그래서 두 구간은 모두 열린 쪽 끝을 가지며 서로 맞닿을 수 없고, 사이에 적어도 한 값이 남습니다.

$F(1) < 0$이면 진행파는 $0$의 쪽이 $1$의 쪽을 밀어내는 방향으로 움직입니다. 아무리 넓은 섬도 가장자리부터 깎여 사라집니다.

## 증명

:::idea
위에서는 상수와 선형 방정식의 해와 진행파로, 아래에서는 넓어지는 아랫해로 막는다. 소멸과 퍼짐이 각각 한 시각의 값으로 판정되므로, 처음 값에 대한 연속 의존이 두 경우를 열린 조건으로 만든다.
:::

:::hint
(2)에서는 $u \le e^{Kt}\mathsf{H}_tu_0$입니다. $e^{Kt}(4\pi t)^{-n/2}$이 가장 작아지는 $t$를 찾아보세요.
:::

:::hint
(4)에서 $u^\sigma(\cdot, t_0)$의 최댓값이 $a$보다 작으면 $\sigma$에 가까운 $\sigma'$에서도 그렇습니다.
:::

:::proof
앞 항목의 (가), (나), (다)와 $[0, 1]$에서 $f$이고 밖에서 $0$인 $\hat f$를 쓴다. 소멸하면서 퍼질 수 없는 것은 $u(0, t)$가 $0$과 $1$로 함께 갈 수 없기 때문이다.

**(1).** $(0, a)$에서 $f < 0$이고 $s \to 0+$일 때 $-f(s)/s \to -f'(0) > 0$이므로 $\eta > 0$이다. $z(t) = Me^{-\eta t}$의 값은 $(0, M]$에 들므로 $f(z) \le -\eta z = z'$이고 $z$는 윗해이다. 시각 $t_0$에서 다시 시작하여 (다)를 쓴다. $\sup_x u(x, t_0) < a$이면 이 수와 $a$ 사이의 $M$을 잡아 소멸을 얻는다. 거꾸로 소멸하면 큰 $t_0$에서 상한이 $a$보다 작다.

**(2).** $(a, 1)$에서 $f > 0$이므로 $K > 0$이고, $s \to 0+$일 때 $f(s)/s$는 음수로 가므로 $K$는 실수이다. $s \ge 0$에서 $\hat f(s) \le Ks$이므로 $e^{Kt}\mathsf{H}_tu_0$은 윗해이고 (다)와 [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제]]의 (8)에 의해
$$
u(x, t) \le \frac{e^{Kt}}{(4\pi t)^{n/2}}\int_{\mathbb{R}^n} u_0
$$
이다. $t = \dfrac{n}{2K}$에서 오른쪽의 계수는
$$
e^{n/2}\Bigl(\frac{K}{2\pi n}\Bigr)^{n/2} = \Bigl(\frac{eK}{2\pi n}\Bigr)^{n/2}
$$
이므로 가정에 의해 이 시각에 $\sup_x u < a$이고 (1)을 쓴다.

**(3).** 퍼짐의 빠르기의 (2)를 $c = c^*/2$로 쓸 때의 $m$, $\rho$를 잡는다. $m$을 키워도 그 (2)의 가정은 더 강해질 뿐이므로 $m > a$로 잡을 수 있다. 조건이 성립하면 $\inf_{\lVert x \rVert \le c^*t/2} u(x, t) \to 1$이고, 콤팩트 집합은 큰 $t$에서 이 공에 들므로 $u$는 퍼진다. 거꾸로 퍼지면 큰 $t_0$에서 $\lVert x \rVert \le \rho$일 때 $u(x, t_0) \ge m$이다. 나머지는 퍼짐의 빠르기의 (2)의 마지막 문장과 (4)이다.

**(4).** $\mathcal{E}$를 $u^\sigma$가 소멸하는 $\sigma$ 전체, $\mathcal{P}$를 퍼지는 $\sigma$ 전체라 하자. 둘은 서로소이고 $0 \in \mathcal{E}$, $1 \in \mathcal{P}$이다. (다)에 의해 $\sigma \le \sigma'$이면 $u^\sigma \le u^{\sigma'} \le 1$이므로, $\sigma' \in \mathcal{E}$이면 $\sigma \in \mathcal{E}$이고 $\sigma \in \mathcal{P}$이면 $\sigma' \in \mathcal{P}$이다. 곧 $\mathcal{E}$와 $\mathcal{P}$는 구간이다.

시각 $t_0$을 정하자. 해는 $\hat f$에 대한 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]이므로 그 항목의 (3)에 의해, 실수 $C$가 있어 모든 $\sigma$, $\sigma'$에서
$$
\begin{aligned}
&\sup_x |u^{\sigma'}(x, t_0) - u^\sigma(x, t_0)| \\
&\ \le C\sup_x |u_0^{\sigma'}(x) - u_0^\sigma(x)|
\end{aligned}
$$
이다.
- $\sigma \in \mathcal{E}$이면 $\sup_x u^\sigma(x, t_0) < a$인 $t_0$이 있다. $\sigma$에 충분히 가까운 $\sigma'$에서도 그렇고 (1)에 의해 $\sigma' \in \mathcal{E}$이다.
- $\sigma \in \mathcal{P}$이면 $t_0$이 있어 $\lVert x \rVert \le \rho$에서 $u^\sigma(x, t_0) \ge \frac{1 + m}{2} > m$이다. $\sigma$에 충분히 가까운 $\sigma'$에서는 $\lVert x \rVert \le \rho$에서 $u^{\sigma'}(x, t_0) \ge m$이고 (3)에 의해 $\sigma' \in \mathcal{P}$이다.

따라서 $\mathcal{E}$와 $\mathcal{P}$는 $[0, 1]$에서 열린집합이다. $\sigma_1 = \sup\mathcal{E}$, $\sigma_2 = \inf\mathcal{P}$라 하면 $\mathcal{E} = [0, \sigma_1)$, $\mathcal{P} = (\sigma_2, 1]$이고 $\sigma_1 > 0$, $\sigma_2 < 1$이다. 서로소이므로 $\sigma_1 \le \sigma_2$이다. $\sigma_1 \le \sigma \le \sigma_2$이면 $\sigma$는 어느 쪽에도 들지 않는다. 소멸하지 않으므로 (1)에 의해 모든 $t$에서 $\sup_x u^\sigma(x, t) \ge a$이다.

**(5).** $F(1) < 0$이면 하나뿐인 빠르기의 (4)에 의해 빠르기 $c_0 < 0$의 진행파가 있다. 퍼짐의 빠르기의 (1)을 $c = 0$으로 쓰면 $c > c_0$이고 $\lVert x \rVert \ge 0$은 모든 $x$이므로 $\sup_x u(x, t) \to 0$이다.
:::

## 예시와 반례

:::example[처음부터 끝까지: 문턱이 4분의 1인 삼차식]
$n = 1$, $f(s) = s(1 - s)(s - \frac14)$이라 합시다. $F(1) = \frac{1}{24} > 0$입니다. $\frac{f(s)}{s} = (1 - s)(s - \frac14)$의 최댓값은 $s = \frac58$에서 $K = \frac{9}{64}$입니다. (2)의 오른쪽은
$$
\frac14\Bigl(\frac{2\pi \cdot 64}{9e}\Bigr)^{1/2} \approx 1.01
$$
입니다. 총량이 $1$인 처음 값 $u_0(x) = \max(1 - |x|, 0)$은 가운데가 $1$까지 올라가 있지만 소멸합니다.

퍼지는 쪽을 봅시다. $c = 0.05$, $m = 0.8$에서 기울기 방정식의 조각은 수치로 $\ell \approx 4.81$에서 $0$에 닿습니다. 따라서 $|x| \le 4.82$에서 $u_0 \ge 0.8$이면 $|x| \le 0.05t$에서 $u \ge 0.8$이 유지되고, $[0.8, 1)$에서 $f > 0$이므로 [[spreading-speed-of-compactly-supported-data|퍼짐의 빠르기]]의 (3)에 의해 해는 퍼집니다. 그 뒤의 빠르기는 [[explicit-travelling-fronts|식으로 적는 진행파]]의 (2)에 의해 $\frac{1 - 2a}{\sqrt2} \approx 0.354$입니다.

두 조건 사이는 넓습니다. 가운데가 $1$이고 양쪽이 길이 $1$의 비탈인 처음 값을 수치로 풀면, 총량이 $2$일 때 소멸하고 $2.5$일 때 퍼집니다.
:::

:::example[서 있는 혹은 어느 쪽도 아니다]
$F(1) > 0$이고 $n = 1$이면 [[steady-states-on-the-line|실수 전체 위의 정상해]]의 (2)에 의해 양수이고 양쪽 끝에서 $0$으로 가는 혹 모양의 정상해가 있습니다. 처음 값을 이 혹으로 잡으면 해는 움직이지 않습니다. 가장 높은 값은 $F$가 다시 $0$이 되는 $\theta > a$이므로 소멸하지도 퍼지지도 않습니다. (4)의 $\sigma_1 \le \sigma \le \sigma_2$에서 일어날 수 있는 일의 하나입니다.
:::

:::counterexample[적분이 음수이면 넓이로 이길 수 없다]
$a = \frac34$이면 $F(1) = -\frac{1}{24} < 0$이고 진행파의 빠르기는 $\frac{1 - 2a}{\sqrt2} \approx -0.354$입니다. $|x| \le 100$에서 $u_0 = 1$이고 받침이 콤팩트이면 처음에는 넓은 섬이지만, 양쪽 끝이 안으로 들어오므로 (5)에 의해 소멸합니다. (3)과 (4)의 $F(1) > 0$은 뺄 수 없습니다. 한편 $u_0 = 1$은 해 $u = 1$을 주므로 (5)에서 받침에 대한 가정도 뺄 수 없습니다.
:::

:::counterexample[한 점의 높이는 기준이 아니다]
$a$보다 높은 점이 있다는 것은 소멸을 막지 못합니다. 위의 $u_0(x) = \max(1 - |x|, 0)$의 최댓값은 $1$이지만 소멸합니다. 거꾸로 $u_0$의 모든 값이 $a$보다 조금이라도 크게 떨어져 있으면, 곧 $u_0 \ge a'$인 $a' > a$가 있으면 [[spatially-homogeneous-solutions|자리에 관계없는 해]]의 (4)에 의해 고르게 $1$로 갑니다.
:::

## 역사와 맥락

(4)에서 $\sigma_1 = \sigma_2$인지, 곧 사이에 값이 하나만 남는지는 더 어려운 문제입니다. 카넬이 직선 위의 점화형에서 소멸과 퍼짐이 구간의 길이로 갈린다는 것을 처음 보였고, 아론슨과 와인버거가 그것을 쌍안정형으로 넓혔습니다. 그 뒤 즐라토시, 두와 마타노, 폴라치크, 무라토프와 중이 여러 가정 아래에서 문턱이 한 값뿐임을 보였습니다. 이 사이트에서는 증명하지 않습니다. $F(1) = 0$인 경우도 이 항목에서 다루지 않았습니다.

## 확인 질문

:::check[F(1) > 0일 때 처음 값의 총량이 아주 큰데도 소멸하는 콤팩트 받침의 처음 값이 있는가?]
있습니다. $u_0$의 최댓값이 $\frac a2$ 이하이고 받침이 아주 넓으면 총량은 얼마든지 크지만 (1)에 의해 소멸합니다.
:::

:::check[(4)에서 처음 값의 가족이 σ에 대하여 연속이라는 가정을 빼면 결론의 어느 부분이 사라지는가?]
소멸과 퍼짐이 여전히 양쪽의 구간을 이루기는 하지만 열린 쪽 끝이라는 결론이 사라집니다. 보기로 $\sigma \le \frac12$에서 $u_0^\sigma = 0$, $\sigma > \frac12$에서 $u_0^\sigma = 1$이면 소멸하는 것은 $[0, \frac12]$이고 퍼지는 것은 $(\frac12, 1]$이어서 사이에 남는 값이 없습니다.
:::
