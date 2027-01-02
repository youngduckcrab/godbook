---
title: 코린의 투영법
title_en: Chorin's Projection Method
aliases: [코린 투영법, 투영법, 쇼랭의 투영법, 분수 걸음법, 압력 보정의 첫 꼴, Chorin projection method, projection method, fractional step method, Chorin-Temam method, non-incremental pressure correction]
kind: method
field: numerical-analysis
msc: ["65M12", "76M20", "76D05"]
level: grad
summary: "나비에–스토크스 방정식의 한 걸음을, 압력을 빼고 속도를 구하는 단계와 발산이 0 인 벡터장으로 투영하는 단계로 나누어 푸는 방법이다. 주기 상자에서 걸음마다 답이 하나 있고 시각의 간격에 조건 없이 에너지가 늘지 않음을 증명하며, 벽이 있을 때 압력이 벽 가까이에서 틀리는 까닭을 계산으로 보인다."
requires: [incompressible-navier-stokes-equations, solenoidal-spaces, helmholtz-leray-decomposition, saddle-point-problem-and-brezzi-theorem, extension-from-a-dense-subspace, lax-milgram-theorem, fejer-kernel]
sources:
  - ref: maeda-soga-chorin-projection
    loc: "2.3절, 식 (2.6)–(2.9), 정리 2.9 (p.10), 정리 2.10 (p.12), 정리 2.11–2.13 (p.13)"
    checked: original
    note: "출처는 유계 영역에서 자리까지 차분으로 바꾼 코린의 방법을 다루고, 한 걸음이 풀린다는 것과 값의 크기가 눌린다는 것을 적은 뒤(정리 2.9, 2.10. (1), (2)에 해당한다), 부분열을 잡아 르레–호프 약한 해로 수렴한다는 것을 보인다. 이 항목은 자리를 바꾸지 않고 주기 상자에서 시각만 나눈 꼴을 다루며, 증명은 이 사이트에서 썼다."
  - ref: rosilho-de-souza-projection-methods
    loc: "1장 (p.6), 2.2절 (pp.15–16), 5.2.3절 (pp.53–54)"
    checked: original
    note: "출처는 코린과 테맘이 따로 내놓은 투영법을, 중간 속도를 구하는 단계와 푸아송 방정식을 풀어 발산이 0 인 벡터장으로 투영하는 단계로 소개한다. 중간 속도에 원래와 같은 벽의 조건을 쓰면 벽 가까이에서 접선 성분의 정확도가 떨어져 수치적인 경계층이 생긴다고 설명한다. 식 (2.26)은 투영한 속도의 접선 성분이 벽의 조건에서 벗어나는 것을 적고, 5.2.3절은 벽 가까이의 속도의 오차를 그림으로 보인다. 참고 '속도도 벽에서 미끄러진다'와 같은 현상이다. 출처가 다루는 방법은 압력을 걸음마다 고쳐 쓰는 꼴이라 이 항목의 것과 다르다. 벽이 있는 통로의 표는 이 사이트에서 계산했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$나 $3$이고 $Q = (0, 2\pi)^n$, $\nu > 0$이다. [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]을 좌표마다 주기가 $2\pi$인 벡터장에서 어림한다.

**공간.** $H_{\mathrm{per}}$, $V_{\mathrm{per}}$, $\mathbf{H}^1_{\mathrm{per}}(Q)$와 벡터장의 원소에 대한 표기는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 주기 상자의 틀 (P)의 것이다. 유한 개의 $\xi \in \mathbb{Z}^n$, $\xi \ne 0$에 대한 합
$$
v(x) = \sum_{\xi}c_\xi\exp(i\langle \xi, x \rangle) \qquad (\mathrm{T})
$$
으로서 $c_\xi \in \mathbb{C}^n$, $c_{-\xi} = \overline{c_\xi}$인 것 전체를 $\mathcal{E}$라 하자. 평균이 $0$인 주기 다항식을 성분으로 하는 실벡터장 전체이다. $\mathcal{E}$의 원소가 주는 원소 전체의 $\mathbf{H}^1(Q)^n$에서의 폐포를 $X$로 쓴다. 곧 $X$는 $\mathbf{H}^1_{\mathrm{per}}(Q)^n$의 원소 가운데 성분의 평균이 모두 $0$인 것 전체이고 $V_{\mathrm{per}} \subseteq X$이다. $v \in \mathcal{E}$에서
$$
\begin{aligned}
\lVert v \rVert^2 &= (2\pi)^n\sum_\xi|c_\xi|^2, \\
\lVert \mathsf{D}v \rVert^2 &= (2\pi)^n\sum_\xi|\xi|^2|c_\xi|^2
\end{aligned}
$$
이므로 $X$에서 $\lVert v \rVert \le \lVert \mathsf{D}v \rVert$이고, $X$에는 내적 $\langle \mathsf{D}v, \mathsf{D}w \rangle$을 준다. $V = V_{\mathrm{per}}$로 줄여 쓴다.

**투영.** $\mathbb{P} : \mathbf{L}^2(Q)^n \to H_{\mathrm{per}}$는 [[helmholtz-leray-decomposition|헬름홀츠–르레 분해]]의 르레 사영이다. $\mathbb{P}$는 (T)의 $c_\xi$를 $c_\xi - |\xi|^{-2}\langle \xi, c_\xi \rangle\xi$로 바꾼다. 따라서 $\mathbb{P}$는 $X$를 $V$로 보내고 $v \in X$에서 $\lVert \mathsf{D}\mathbb{P}v \rVert \le \lVert \mathsf{D}v \rVert$이다.

**대류항.** $u, v, w \in \mathcal{E}$이고 $\operatorname{div}u = 0$일 때
$$
b(u, v, w) = \int_Q\langle (u \cdot \nabla)v, w \rangle
$$
로 둔다. 아래 (1)에 의해 $b$는 $V \times X \times X$까지 연속으로 늘어나고, 늘어난 것도 $b$로 쓴다.

**코린의 투영법**은 다음 절차이다.

- **쓸 수 있는 때.** 시각에 따라 변하는 비압축 흐름을 차례로 계산할 때. 속도와 압력을 한꺼번에 푸는 안장점 문제를 피하고 싶을 때이다.
- **준비.** 시각의 간격 $k > 0$과 $u^0 \in V$, 힘 $f^1, f^2, \dots \in \mathbf{L}^2(Q)^n$을 정한다.
- **첫째 단계(임시 속도).** 압력을 뺀 방정식을 푼다. 모든 $v \in X$에서
  $$
  \begin{aligned}
  &\frac1k\langle \widetilde{u}^{m+1} - u^m, v \rangle \\
  &\quad + b(u^m, \widetilde{u}^{m+1}, v) \\
  &\quad + \nu\langle \mathsf{D}\widetilde{u}^{m+1}, \mathsf{D}v \rangle = \langle f^{m+1}, v \rangle
  \end{aligned}
  $$
  인 $\widetilde{u}^{m+1} \in X$를 구한다.
- **둘째 단계(투영).** $u^{m+1} = \mathbb{P}\widetilde{u}^{m+1}$로 둔다. 실제로는 평균이 $0$인 주기함수 $\phi^{m+1}$을
  $$
  \operatorname{lap}\phi^{m+1} = \frac1k\operatorname{div}\widetilde{u}^{m+1}
  $$
  에서 구하고 $u^{m+1} = \widetilde{u}^{m+1} - k\operatorname{grad}\phi^{m+1}$로 고친다. $\phi^{m+1}$을 압력의 어림으로 쓴다.
- **안 되는 때.** 벽이 있으면 둘째 단계가 $\phi$의 법선도함수를 벽에서 $0$으로 강요하므로 벽 가까이의 압력을 믿을 수 없다. 시각에 따르지 않는 흐름에 다가가도 답에 $k$에 따르는 오차가 남을 수 있다. 시각에 대해 이차의 정확도가 필요하면 고친 꼴을 써야 한다.

다음이 성립한다.

1. (**걸음마다 답이 하나**) $n$에만 따르는 수 $C$가 있어 $u \in V$, $v, w \in X$에서
   $$
   \begin{aligned}
   &|b(u, v, w)| \\
   &\quad \le C\lVert \mathsf{D}u \rVert\lVert \mathsf{D}v \rVert\lVert \mathsf{D}w \rVert, \\
   &b(u, v, w) = -b(u, w, v), \\
   &b(u, v, v) = 0
   \end{aligned}
   $$
   이다. 모든 $k > 0$과 $m \ge 0$에서 $\widetilde{u}^{m+1} \in X$와 $u^{m+1} \in V$가 정확히 하나씩 정해진다.
2. (**조건 없는 안정성**)
   $$
   \begin{aligned}
   &\lVert \widetilde{u}^{m+1} \rVert^2 + \lVert \widetilde{u}^{m+1} - u^m \rVert^2 \\
   &\qquad + 2\nu k\lVert \mathsf{D}\widetilde{u}^{m+1} \rVert^2 \\
   &\quad = \lVert u^m \rVert^2 + 2k\langle f^{m+1}, \widetilde{u}^{m+1} \rangle
   \end{aligned}
   $$
   이고 $\lVert u^{m+1} \rVert \le \lVert \widetilde{u}^{m+1} \rVert$이다. 특히 $f^{m+1} = 0$이면 모든 $k > 0$에서
   $$
   \begin{aligned}
   &\lVert u^{m+1} \rVert^2 + 2\nu k\lVert \mathsf{D}\widetilde{u}^{m+1} \rVert^2 \\
   &\quad \le \lVert u^m \rVert^2
   \end{aligned}
   $$
   이다.
3. (**대류항이 없을 때**) 첫째 단계에서 $b$를 뺀 방법, 곧 스토크스 방정식의 투영법에서 $u^{m+1}$은 모든 $v \in V$에서
   $$
   \begin{aligned}
   &\frac1k\langle u^{m+1} - u^m, v \rangle \\
   &\quad + \nu\langle \mathsf{D}u^{m+1}, \mathsf{D}v \rangle = \langle f^{m+1}, v \rangle
   \end{aligned}
   $$
   인 $V$의 하나뿐인 원소이다. 곧 둘로 나누지 않은 음함수 오일러 방법의 답과 같다.
4. (매끄러운 벡터장) 좌표마다 주기가 $2\pi$인 함수와 벡터장에 대하여 다음이 성립한다.
   - (i) 연속미분가능하고 평균이 $0$인 벡터장은 $X$의 원소를 주고 그 약한 도함수는 보통의 도함수이다. 발산이 $0$이면 $V$의 원소를 준다.
   - (ii) $g$가 두 번 연속미분가능한 함수이면 $\operatorname{grad}g$는 $X$의 원소를 주고 $\mathbb{P}\operatorname{grad}g = 0$이다.
   - (iii) $u \in V$, $w \in X$이고 $v$가 연속미분가능하고 평균이 $0$인 벡터장이면 $b(u, v, w) = \langle (u \cdot \nabla)v, w \rangle$이다. 여기서 $(u \cdot \nabla)v$는 $i$번째 성분이 유계 함수 $\partial_jv_i$를 $u_j$에 곱해 $j$에 걸쳐 더한 것인 $\mathbf{L}^2(Q)^n$의 원소이다.
:::

:::english
Let $n$ be $2$ or $3$, $Q = (0, 2\pi)^n$ and $\nu > 0$. We approximate the incompressible Navier–Stokes equations for vector fields that are $2\pi$-periodic in each coordinate.

**Spaces.** The spaces $H_{\mathrm{per}}$, $V_{\mathrm{per}}$ and $\mathbf{H}^1_{\mathrm{per}}(Q)$ are those of the periodic setting in the entry on solenoidal spaces. Let $\mathcal{E}$ be the set of finite sums $v(x) = \sum_\xi c_\xi\exp(i\langle \xi, x \rangle)$ over nonzero $\xi \in \mathbb{Z}^n$ with $c_\xi \in \mathbb{C}^n$, $c_{-\xi} = \overline{c_\xi}$, and $X$ its closure in $\mathbf{H}^1(Q)^n$. Thus $X$ consists of the elements of $\mathbf{H}^1_{\mathrm{per}}(Q)^n$ whose components have mean $0$, and $V_{\mathrm{per}} \subseteq X$. On $\mathcal{E}$ we have $\lVert v \rVert^2 = (2\pi)^n\sum|c_\xi|^2$ and $\lVert \mathsf{D}v \rVert^2 = (2\pi)^n\sum|\xi|^2|c_\xi|^2$, so $\lVert v \rVert \le \lVert \mathsf{D}v \rVert$ on $X$, and $X$ carries the inner product $\langle \mathsf{D}v, \mathsf{D}w \rangle$. We write $V = V_{\mathrm{per}}$.

**Projection.** Let $\mathbb{P} : \mathbf{L}^2(Q)^n \to H_{\mathrm{per}}$ be the Leray projection. It replaces $c_\xi$ by $c_\xi - |\xi|^{-2}\langle \xi, c_\xi \rangle\xi$. Hence it maps $X$ into $V$, and $\lVert \mathsf{D}\mathbb{P}v \rVert \le \lVert \mathsf{D}v \rVert$ for $v \in X$.

**Convection.** For $u, v, w \in \mathcal{E}$ with $\operatorname{div}u = 0$ put $b(u, v, w) = \int_Q\langle (u \cdot \nabla)v, w \rangle$. By (1) this extends continuously to $V \times X \times X$.

**Chorin's projection method** is the following procedure.

- **When to use it.** For computing time-dependent incompressible flows step by step, when one wants to avoid the saddle point problem for velocity and pressure together.
- **Preparation.** Choose a time step $k > 0$, $u^0 \in V$ and forces $f^1, f^2, \dots \in \mathbf{L}^2(Q)^n$.
- **Step one (tentative velocity).** Solve the equation without pressure: find $\widetilde{u}^{m+1} \in X$ with $\frac1k\langle \widetilde{u}^{m+1} - u^m, v \rangle + b(u^m, \widetilde{u}^{m+1}, v) + \nu\langle \mathsf{D}\widetilde{u}^{m+1}, \mathsf{D}v \rangle = \langle f^{m+1}, v \rangle$ for all $v \in X$.
- **Step two (projection).** Put $u^{m+1} = \mathbb{P}\widetilde{u}^{m+1}$. In practice one solves $\operatorname{lap}\phi^{m+1} = \frac1k\operatorname{div}\widetilde{u}^{m+1}$ for a periodic $\phi^{m+1}$ of mean $0$ and sets $u^{m+1} = \widetilde{u}^{m+1} - k\operatorname{grad}\phi^{m+1}$. The function $\phi^{m+1}$ serves as the approximate pressure.
- **When it fails.** With walls, step two forces the normal derivative of $\phi$ to vanish there, so the pressure near the walls cannot be trusted. Near a steady flow an error depending on $k$ may remain. Second-order accuracy in time needs a modified form.

1. (One answer per step) There is $C$ depending only on $n$ with $|b(u, v, w)| \le C\lVert \mathsf{D}u \rVert\lVert \mathsf{D}v \rVert\lVert \mathsf{D}w \rVert$, $b(u, v, w) = -b(u, w, v)$ and $b(u, v, v) = 0$ for $u \in V$, $v, w \in X$. For all $k > 0$ and $m \ge 0$, $\widetilde{u}^{m+1} \in X$ and $u^{m+1} \in V$ are uniquely determined.
2. (Unconditional stability) $\lVert \widetilde{u}^{m+1} \rVert^2 + \lVert \widetilde{u}^{m+1} - u^m \rVert^2 + 2\nu k\lVert \mathsf{D}\widetilde{u}^{m+1} \rVert^2 = \lVert u^m \rVert^2 + 2k\langle f^{m+1}, \widetilde{u}^{m+1} \rangle$ and $\lVert u^{m+1} \rVert \le \lVert \widetilde{u}^{m+1} \rVert$. In particular, if $f^{m+1} = 0$, then $\lVert u^{m+1} \rVert^2 + 2\nu k\lVert \mathsf{D}\widetilde{u}^{m+1} \rVert^2 \le \lVert u^m \rVert^2$ for every $k > 0$.
3. (Without convection) In the method with $b$ removed, that is, the projection method for the Stokes equations, $u^{m+1}$ is the unique element of $V$ with $\frac1k\langle u^{m+1} - u^m, v \rangle + \nu\langle \mathsf{D}u^{m+1}, \mathsf{D}v \rangle = \langle f^{m+1}, v \rangle$ for all $v \in V$. It agrees with the unsplit implicit Euler method.
4. (Smooth fields) For functions and fields $2\pi$-periodic in each coordinate: (i) a continuously differentiable field of mean $0$ gives an element of $X$ whose weak derivatives are the ordinary ones, and an element of $V$ if its divergence is $0$; (ii) if $g$ is twice continuously differentiable, then $\operatorname{grad}g$ gives an element of $X$ and $\mathbb{P}\operatorname{grad}g = 0$; (iii) if $u \in V$, $w \in X$ and $v$ is a continuously differentiable field of mean $0$, then $b(u, v, w) = \langle (u \cdot \nabla)v, w \rangle$, where the $i$-th component of $(u \cdot \nabla)v$ is the sum over $j$ of $u_j$ multiplied by the bounded function $\partial_jv_i$.
:::

## 직관

비압축 흐름에서 압력은 스스로 변해 가는 양이 아닙니다. 속도가 발산이 $0$인 채로 남게 그때그때 맞추는 힘입니다. 그래서 속도와 압력을 함께 풀면 걸음마다 [[saddle-point-problem-and-brezzi-theorem|안장점 문제]]가 나옵니다. 코린의 생각은 이 맞추는 일을 뒤로 미루는 것입니다. 먼저 압력을 잊고 유체를 밀어 봅니다. 그러면 어딘가는 눌리고 어딘가는 벌어진 속도가 나옵니다. 그다음 눌리고 벌어진 만큼을 기울기 하나로 걷어 냅니다.

두 단계는 저마다 쉬운 문제입니다. 첫째는 대류와 확산의 방정식이고, 둘째는 푸아송 방정식 하나입니다. 걷어 내는 일은 직교사영이라 속도의 크기를 늘리지 않습니다. 그래서 첫째 단계가 안정하면 전체가 안정합니다. (2)가 그 말이고, 걸음을 아무리 크게 잡아도 성립합니다. 안정하다는 것이 정확하다는 뜻은 아닙니다. 오차는 [[error-of-the-projection-method|투영법의 오차]]에서 따로 셉니다.

주기 상자에서는 투영과 라플라시안의 순서를 바꿀 수 있습니다. 그래서 대류항이 없으면 (3)처럼 둘로 나눈 것이 아무 손해도 아닙니다. 벽이 있으면 이 사정이 깨집니다. 투영한 속도는 벽을 뚫지는 않지만 벽을 따라 미끄러질 수 있고, 압력에는 원래 방정식에 없던 벽의 조건이 생깁니다.

## 왜 올바른가

**준비.** $\mathcal{E}$의 원소의 노름의 식은 $\exp(i\langle \xi, x \rangle)$들이 $Q$에서 서로 직교하고 저마다 노름의 제곱이 $(2\pi)^n$이라는 것에서 나옵니다. $\xi \ne 0$인 정수 벡터에서 $|\xi| \ge 1$이므로 $\lVert v \rVert \le \lVert \mathsf{D}v \rVert$입니다. $v \in \mathcal{E}$의 계수를 위의 식으로 바꾼 것을 $w$라 하면 $w$의 계수는 $\xi$와 직교하므로 $\operatorname{div}w = 0$이고, $v - w$의 계수는 $\xi$의 배수이므로 $v - w$는 주기 다항식의 기울기입니다. 헬름홀츠–르레 분해의 (3)에 의해 $\mathbb{P}w = w$이고 $\mathbb{P}(v - w) = 0$이므로 $\mathbb{P}v = w$입니다. 계수마다 직교사영이므로 $|\xi|^2$을 곱해 더해도 크기가 늘지 않고, $\mathcal{E}$에서 얻은 부등식과 $\mathbb{P}v \in V$는 폐포인 $X$로 넘어갑니다.

**(1) 대류항의 어림.** 먼저 $\mathcal{E}$의 원소의 성분 $g$에 대하여 $\lVert g^2 \rVert \le C_1\lVert \mathsf{D}g \rVert^2$을 봅니다. $g$의 계수를 $c_\xi$라 하면 $g^2$의 계수는 $\sum_\eta c_\eta c_{\xi-\eta}$이고, 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
&\Bigl|\sum_\eta c_\eta c_{\xi-\eta}\Bigr|^2 \le \Bigl(\sum_\eta\frac{1}{|\eta|^2|\xi - \eta|^2}\Bigr) \\
&\qquad \cdot \sum_\eta|\eta|^2|c_\eta|^2|\xi - \eta|^2|c_{\xi-\eta}|^2
\end{aligned}
$$
입니다. 합은 $\eta \ne 0$, $\eta \ne \xi$에 걸친 것입니다. 괄호 안은 코시–슈바르츠 부등식을 한 번 더 써서 $\sigma_n = \sum_{\eta \ne 0}|\eta|^{-4}$ 이하입니다. 좌표의 절댓값의 최댓값이 $r$인 정수 벡터는 $2n(2r + 1)^{n-1}$개 이하이고 $n \le 3$이므로, $\sigma_n$은 $r^{-2}$의 상수배의 합으로 눌려 유한합니다. $\xi$에 걸쳐 더하면
$$
\lVert g^2 \rVert^2 \le \frac{\sigma_n}{(2\pi)^n}\lVert \mathsf{D}g \rVert^4
$$
입니다. 네제곱의 적분이 눌렸으므로, 코시–슈바르츠 부등식을 두 번 써서
$$
\begin{aligned}
&\Bigl|\int_Qu_j\,\partial_jv_i\,w_i\Bigr| \le \lVert u_jw_i \rVert\lVert \partial_jv_i \rVert \\
&\quad \le \lVert u_j^2 \rVert^{1/2}\lVert w_i^2 \rVert^{1/2}\lVert \partial_jv_i \rVert
\end{aligned}
$$
를 얻고, $i$, $j$에 걸쳐 더하면 첫 부등식입니다. 이 부등식 덕분에 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)를 한 자리씩 써서 $b$를 $V \times X \times X$까지 늘릴 수 있고, 부등식도 그대로 넘어갑니다.

$\mathcal{E}$에서 $\operatorname{div}u = 0$이면
$$
\begin{aligned}
&\langle (u \cdot \nabla)v, w \rangle + \langle (u \cdot \nabla)w, v \rangle \\
&\quad = \operatorname{div}\bigl(\langle v, w \rangle u\bigr)
\end{aligned}
$$
이고, 주기함수의 편도함수를 한 주기에서 적분하면 $0$입니다. 따라서 $b(u, v, w) = -b(u, w, v)$이고 $w = v$이면 $0$입니다. 양쪽이 연속이므로 늘린 것에서도 성립합니다.

**(1) 답이 하나.** $X$ 위의 형식
$$
\begin{aligned}
a(v, z) &= \frac1k\langle v, z \rangle + b(u^m, z, v) \\
&\quad + \nu\langle \mathsf{D}v, \mathsf{D}z \rangle
\end{aligned}
$$
는 위의 부등식에 의해 유계이고, $a(v, v) \ge \nu\lVert \mathsf{D}v \rVert^2$이므로 강압적입니다. $v$를 $\tfrac1k\langle u^m, v \rangle + \langle f^{m+1}, v \rangle$로 보내는 범함수도 유계입니다. [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)이 $\widetilde{u}^{m+1}$을 하나 줍니다. $u^{m+1} = \mathbb{P}\widetilde{u}^{m+1} \in V$이므로 다음 걸음을 이어 갈 수 있습니다. $\widetilde{u}^{m+1}$의 계수가 $c_\xi$의 꼴이면 $\phi^{m+1}$의 계수는 $-\tfrac{i}{k}|\xi|^{-2}\langle \xi, c_\xi \rangle$이고 그 기울기의 $k$배를 빼면 $\mathbb{P}$의 식이 됩니다.

**(2) 안정성.** 첫째 단계에 $v = \widetilde{u}^{m+1}$을 넣으면 $b$의 항이 $0$입니다. $2k$를 곱하고
$$
\begin{aligned}
&2\langle \widetilde{u} - u^m, \widetilde{u} \rangle \\
&\quad = \lVert \widetilde{u} \rVert^2 + \lVert \widetilde{u} - u^m \rVert^2 - \lVert u^m \rVert^2
\end{aligned}
$$
를 쓰면 등식입니다. 둘째 단계는 직교사영이라 노름을 늘리지 않습니다.

**(3) 대류항이 없을 때.** $v \in V$이면 $\mathbb{P}v = v$이므로 $\langle \widetilde{u}, v \rangle = \langle \mathbb{P}\widetilde{u}, v \rangle = \langle u^{m+1}, v \rangle$입니다. 계수로 적으면 $\langle \mathsf{D}\widetilde{u}, \mathsf{D}v \rangle = \langle \mathsf{D}u^{m+1}, \mathsf{D}v \rangle$도 같은 까닭으로 성립합니다. 첫째 단계의 식에 $v \in V$를 넣으면 (3)의 식이 됩니다. $V$에서 이 식의 해가 하나뿐인 것은 랙스–밀그램 정리의 (3)입니다.

**(4) 매끄러운 벡터장.** [[fejer-kernel|페예르 핵]] $K_N$으로 연속인 주기함수 $g$에 대하여
$$
\begin{aligned}
g_N(x) &= \frac{1}{(2\pi)^n}\int_{[-\pi, \pi]^n}K_N(y_1) \\
&\qquad \cdots K_N(y_n)\,g(x - y)\,dy
\end{aligned}
$$
로 둡니다. $K_N$은 삼각다항식이므로 $g_N$은 $\exp(i\langle \xi, x \rangle)$들의 유한 합입니다. 페예르 핵의 (4), (5)에 의해 $K_N \ge 0$이고 평균이 $1$이며, (6)에 의해 $\delta \le |y_j| \le \pi$인 곳에서 $K_N(y_j) \le 36/(N\delta^2)$입니다. $|g| \le B$이고 모든 좌표의 차가 $\delta$ 이하인 두 점에서 $g$의 값의 차가 $\varepsilon$ 이하이면
$$
|g_N(x) - g(x)| \le \varepsilon + \frac{72nB}{N\delta^2}
$$
이므로 $g_N$은 $g$로 고르게 수렴합니다. $g$가 연속미분가능하면 적분 안에서 미분하여 $\partial_jg_N = (\partial_jg)_N$이고 이것도 $\partial_jg$로 고르게 수렴합니다.

(i) $v$의 성분마다 이렇게 하면 평균은 바뀌지 않으므로 $v_N \in \mathcal{E}$이고, $v_N$과 그 도함수가 고르게 수렴하므로 $\mathbf{H}^1(Q)^n$에서 $v$로 수렴합니다. $\operatorname{div}v_N = (\operatorname{div}v)_N$이므로 발산이 $0$이면 $v_N$도 그렇습니다. (ii) $\operatorname{grad}g_N = (\operatorname{grad}g)_N$의 계수는 $\xi$의 배수이므로 $\mathbb{P}\operatorname{grad}g_N = 0$이고, 극한에서도 그렇습니다. (iii) $u, w \in \mathcal{E}$이고 $v_N$이 위의 것이면 $b(u, v_N, w)$는 적분이고, $N$을 키우면 왼쪽은 (1)에 의해, 오른쪽은 고른 수렴에 의해 $v$의 것으로 갑니다. 그다음 양쪽이 $u$와 $w$에 대하여 연속이므로 $V$와 $X$로 늘립니다.

## 예시와 반례

:::example[파 하나의 한 걸음]
$n = 2$, $u^0 = 0$이고 힘이 $f^1 = (\sin x_1 + \sin x_2, 0)$이라 합시다. $u^0 = 0$이므로 대류항이 없습니다. 첫째 단계는 $\bigl(\tfrac1k - \nu\operatorname{lap}\bigr)\widetilde{u} = f^1$이고 두 사인은 모두 $-\operatorname{lap}$의 고윳값이 $1$이므로
$$
\widetilde{u} = \frac{k}{1 + \nu k}(\sin x_1 + \sin x_2, 0)
$$
입니다. 발산은 $\tfrac{k}{1 + \nu k}\cos x_1$이고 $\phi^1 = -\tfrac{1}{1 + \nu k}\cos x_1$입니다. $k\operatorname{grad}\phi^1$을 빼면 $u^1 = \tfrac{k}{1 + \nu k}(\sin x_2, 0)$입니다. 참압력은 $-\cos x_1$이므로 $\phi^1$은 $1 + \nu k$로 나눈 만큼 다릅니다.
:::

:::counterexample[벽에서 압력이 틀린다]
$0 < y < 1$인 통로에서 $x$ 방향으로 주기가 $2\pi$인 스토크스 방정식을 $\nu = 1$로 풉니다. 참해를
$$
\begin{aligned}
\psi &= \cos t\;y^2(1 - y)^2\sin x, \\
u &= (\partial_y\psi, -\partial_x\psi), \\
p &= \cos t\;(y - \tfrac12)\cos x
\end{aligned}
$$
로 정하고 힘을 여기에 맞춥니다. 임시 속도는 벽에서 $0$으로, $\phi$는 벽에서 $\partial_y\phi = 0$으로 둡니다. $t = 1$에서 견준 값입니다(반올림).

| $k$ | 속도의 오차 | 압력의 오차 | 벽에서 $\lvert \partial_y\phi - \partial_yp \rvert$ |
|---|---|---|---|
| $1/20$ | $7.72 \times 10^{-3}$ | $0.105$ | $0.540$ |
| $1/80$ | $2.76 \times 10^{-3}$ | $0.0400$ | $0.540$ |
| $1/320$ | $7.99 \times 10^{-4}$ | $0.0137$ | $0.540$ |

가운데 두 열은 통로 위의 제곱적분으로 잰 것이고, 마지막 열은 벽의 점에 걸친 최댓값입니다. 속도와 압력의 오차는 줄지만 벽에서 압력의 기울기는 조금도 나아지지 않습니다. 언제나 $\partial_y\phi = 0$이고 참값의 최댓값은 $\cos 1 = 0.540\ldots$이기 때문입니다. 통로의 한가운데 높이에서는 같은 차가 $0.14$에서 $0.0032$로 줄어듭니다. 틀린 곳이 벽 가까이의 얇은 층에 몰리는 것입니다.
:::

:::remark[속도도 벽에서 미끄러진다]
투영한 속도 $u^{m+1} = \widetilde{u}^{m+1} - k\operatorname{grad}\phi^{m+1}$은 벽에서 법선 성분이 $0$이지만 벽을 따라가는 성분은 $-k$와 $\phi$의 접선 방향 도함수의 곱입니다. 위의 계산에서 그 최댓값은 $k = 1/20$일 때 $0.0072$, $k = 1/320$일 때 $0.00075$입니다. 벽의 값이 중요하면 $u^{m+1}$ 대신 $\widetilde{u}^{m+1}$을 보고할 수 있습니다. 그쪽은 벽에서 $0$인 대신 발산이 정확히 $0$이 아닙니다.
:::

## 확인 질문

:::check[$f = 0$이고 $\lVert u^{m+1} \rVert = \lVert u^m \rVert$이면 $u^m$은 무엇인가?]
(2)에 의해 $\lVert \mathsf{D}\widetilde{u}^{m+1} \rVert = 0$이므로 $\widetilde{u}^{m+1} = 0$이고 $u^{m+1} = 0$입니다. 따라서 $u^m = 0$입니다. 평균이 $0$인 흐름은 힘이 없으면 걸음마다 반드시 느려집니다.
:::

:::check[첫째 단계의 대류항을 $b(u^m, u^m, v)$로 바꾸면 (2)의 증명은 어디서 막히는가?]
$v = \widetilde{u}^{m+1}$을 넣었을 때 $b(u^m, u^m, \widetilde{u}^{m+1})$이 남습니다. 둘째와 셋째 자리가 달라서 $0$이라고 할 수 없습니다. 연립방정식은 쉬워지지만, 조건 없는 안정성은 이 증명으로 나오지 않습니다.
:::
