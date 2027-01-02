---
title: 라플라스 방정식의 방법이 막히는 영역과 자료
title_en: Domains and Data Where Methods for Laplace's Equation Fail
aliases: [방법이 막히는 영역, 영상법이 안 되는 쐐기, L자 영역의 꼭짓점, 구멍 뚫린 공의 디리클레 문제, domains where methods fail]
kind: proposition
field: partial-differential-equations
msc: ["35J05", "35J25", "35B65"]
level: grad
summary: "라플라스 방정식과 푸아송 방정식을 푸는 방법이 저마다 막히는 일곱 경우를 모으고, 같은 문제에서 무엇은 여전히 되는지를 짝지어 증명한다. 각이 120도인 쐐기, L자 영역, 한 점을 뺀 공, 르베그의 가시, 연속이기만 한 자료, 유계가 아닌 영역의 유일성, 총량이 0 이 아닌 평면의 자료를 다룬다."
requires: [method-of-images, conformal-mapping-method, exterior-cone-condition, dirichlet-problem-for-continuous-data, poisson-equation-numerical-examples, removable-singularity-in-rn, classical-solvability-of-the-poisson-problem, green-function-of-a-bounded-domain, boundary-continuity-by-barriers, lebesgue-spine, perron-method, regular-boundary-point, weak-solution-of-the-dirichlet-problem, hoelder-continuous-data-for-the-poisson-equation, classical-and-weak-solutions, restriction-and-zero-extension-in-l2, l2-space-of-an-open-set, green-function-of-the-half-space, images-in-a-slab, exterior-dirichlet-problem, newtonian-potential-at-infinity, newtonian-potential-of-bounded-data, fundamental-solution-of-the-laplacian, spherical-mean-in-rn, maximum-principle-on-a-compact-set, one-poisson-problem-by-several-methods, harmonic-function-in-rn, vector-fields-and-forms, open-ball, interior-and-closure, boundary]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "변수분리를 쓸 수 있는 영역에 관한 말 laplace.tex:4259–4265, 페론의 방법과 퍼텐셜의 방법의 견줌 laplace.tex:3678–3688, 장벽 조건 laplace.tex:4054–4063, 없앨 수 있는 특이점의 보조정리 potential.tex:305–405"
    checked: original
    note: "출처에서 가져온 것은 변수분리가 모양이 좋은 영역에만 쓰인다는 말, 페론의 방법이 존재만 주고 식은 주지 않는다는 말, 경계값을 맞추는 데 장벽이 쓰인다는 것이다. (3)의 (i)에서 한 점의 값이 정해져 버리는 까닭은 potential.tex 의 보조정리와 같다. 기본해보다 느리게 커지는 조화함수는 그 점까지 조화로 이어진다. 이 항목은 방법마다 막히는 영역을 하나씩 들어 되는 방법과 짝짓는다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "2.2절의 Two counterexamples, p.34"
    checked: original
    note: "출처는 첫 반례 (x² − y²) log(x² + y²) 를 적은 뒤, 로그에 로그를 한 번 더 씌워 라플라시안은 연속이지만 이계 도함수는 유계가 아닌 함수로 고친다. (5)의 자료는 이 고친 함수를 n차원으로 옮긴 것의 라플라시안이다. 이 항목은 그 자료에도 약한 해가 있다는 것을 덧붙이고, 그 약한 해가 원점의 어떤 둘레에서도 두 번 연속미분가능하지 않다고 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], $\overline{\Omega}$와 $\partial\Omega$는 [[interior-and-closure|폐포]]와 [[boundary|경계]]이다. 바깥 공 조건은 [[boundary-continuity-by-barriers|장벽함수와 경계까지의 연속성]], 정칙인 경계점은 [[regular-boundary-point|장벽과 정칙인 경계점]], 고전적 해와 페론 해 $\operatorname{Per} g$는 [[perron-method|페론의 방법]], 약한 해는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 것이다. $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], 국소적으로 횔더 연속은 [[hoelder-continuous-data-for-the-poisson-equation|횔더 연속인 자료와 푸아송 방정식]]의 것이다.

1. (**각이 120도인 쐐기: 영상법이 막히고 등각사상은 된다**) $V = \{re^{i\theta} : r > 0,\ 0 < \theta < \frac{2\pi}{3}\}$라 하자.
   - (i) $y \in V$이면, $V$ 밖의 유한 개의 점에 실수배한 기본해를 놓고 상수를 더하여 $y$의 기본해를 $\partial V$에서(놓은 점은 빼고) 지울 수는 없다.
   - (ii) $z = re^{i\theta}$, $w = te^{i\psi}$가 $V$의 서로 다른 점이고 $0 < \theta, \psi < \frac{2\pi}{3}$이면 $V$의 그린 함수는
     $$
     \begin{aligned}
     &\mathfrak{G}_V(z, w) \\
     &\ = \frac{1}{4\pi}\ln\frac{N(\theta - \psi)}{N(\theta + \psi)}, \\
     &N(\eta) = r^3 + t^3 \\
     &\qquad\quad - 2(rt)^{3/2}\cos\frac{3\eta}{2}
     \end{aligned}
     $$
     이다. 부호는 $\operatorname{lap} u = f$에 맞춘 것이다.
2. (**L자 영역: 바깥 공과 유계인 기울기가 막히고 존재는 된다**) $\Omega_{\mathrm{L}}$은 $-1 < x, y < 1$이고 $x < 0$이거나 $y > 0$인 점 $(x, y)$ 전체이다.
   - (i) $\Omega_{\mathrm{L}}$은 $0$에서 바깥 공 조건을 만족하지 않는다.
   - (ii) $\Omega_{\mathrm{L}}$의 모든 경계점은 정칙이다. $f : \Omega_{\mathrm{L}} \to \mathbb{R}$가 유계이고 국소적으로 횔더 연속이며 $g : \partial\Omega_{\mathrm{L}} \to \mathbb{R}$가 연속이면, $\Omega_{\mathrm{L}}$에서 $-\operatorname{lap} u = f$이고 경계에서 $u = g$인, 폐포에서 연속이고 안에서 두 번 연속미분가능한 함수가 정확히 하나 있다.
   - (iii) $0 < \rho$, $0 \le \theta \le \frac{3\pi}{2}$에서 $w(\rho\cos\theta, \rho\sin\theta) = \rho^{2/3}\sin\frac{2\theta}{3}$이고 $w(0) = 0$인 함수는 $\overline{\Omega_{\mathrm{L}}}$에서 연속이고 $\Omega_{\mathrm{L}}$에서 조화이며 $0$에서 만나는 두 변에서 $0$이지만, 기울기는 $0$의 둘레에서 유계가 아니다.
3. (**구멍 뚫린 공: 구멍이 한 점이면 막히고 공이면 된다**) $n \ge 2$이고 $\varphi$는 $\partial B(0, 1)$ 위의 실숫값 연속함수, $\gamma$는 실수이다. 평균 $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 것이다.
   - (i) $B(0, 1) - \{0\}$에서 조화이고 $C(0, 1)$에서 연속이며 구면에서 $\varphi$, $0$에서 $\gamma$인 함수가 있는 것은 정확히 $\gamma = \mathsf{m}(\varphi)$일 때이다.
   - (ii) $0 < a < 1$이면 $B(0, 1) - C(0, a)$의 경계 위의 모든 연속인 실숫값 함수에 대하여 그것을 경계값으로 하는 고전적 해가 정확히 하나 있다.
4. (**르베그의 가시: 고전적 해가 막히고 페론 해와 약한 해는 된다**) $\Omega \subseteq \mathbb{R}^3$과 연속함수 $g : \partial\Omega \to \mathbb{R}$가 [[lebesgue-spine|르베그의 가시]]의 (3)의 것이라 하자. 경계값이 $g$인 고전적 해는 없다. 그러나 $\operatorname{Per} g$는 $\Omega$에서 조화이고, 모든 $f \in \mathbf{L}^2(\Omega)$에 대하여 $-\operatorname{lap} u = f$의 디리클레 문제의 약한 해가 정확히 하나 있다.
5. (**연속이기만 한 자료: 두 번 미분가능한 해가 막히고 약한 해는 된다**) $n \ge 2$, $D = B(0, \frac{1}{2})$이고 $f_0 : D \to \mathbb{R}$는 횔더 연속인 자료와 푸아송 방정식의 (3)의 연속함수라 하자. $-\operatorname{lap} u = J_Df_0$의 디리클레 문제의 약한 해 $u$가 정확히 하나 있다. 그러나 $0 < \delta \le \frac{1}{2}$인 어떤 $\delta$에서도, $u$의 $B(0, \delta)$로의 [[restriction-and-zero-extension-in-l2|제한]]을 주는 두 번 연속미분가능한 함수 $B(0, \delta) \to \mathbb{R}$는 없다.
6. (**유계가 아닌 영역: 유일성이 막히고 조건을 더하면 된다**) 다음 함수는 각각의 영역에서 조화이고 폐포에서 연속이며 경계에서 $0$이지만 $0$이 아니다.
   - (i) $n \ge 2$, $H = \{x_n > 0\}$에서 $x_n$. 유계라는 조건을 더하면 $0$뿐이다.
   - (ii) $n \ge 2$, $L > 0$, $0 < x_1 < L$인 판에서 $\sin\frac{\pi x_1}{L}\exp\frac{\pi x_2}{L}$. 유계라는 조건을 더하면 $0$뿐이다.
   - (iii) $n \ge 3$, $E = \mathbb{R}^n - C(0, 1)$에서 $1 - \lVert x \rVert^{2-n}$. 이 함수는 유계이다. $\lVert x \rVert \to \infty$에서 $0$으로 간다는 조건을 더하면 $0$뿐이다.
7. (**평면의 자료: 유계인 해가 막히고 로그로 커지는 해는 된다**) $f : \mathbb{R}^2 \to \mathbb{R}$가 국소적으로 횔더 연속이고 어떤 공 밖에서 $0$이며 $Q = \int_{\mathbb{R}^2}f \ne 0$이라 하자. $\mathbb{R}^2$에서 $-\operatorname{lap} u = f$인 두 번 연속미분가능한 $u$는 모두 유계가 아니다. 그 가운데 하나인 $-\operatorname{New} f$에 대하여 실수 $A$와 $R_1 \ge 1$이 있어 $\lVert x \rVert \ge R_1$이면
   $$
   \begin{aligned}
   &\Bigl|-\operatorname{New} f(x) + \frac{Q}{2\pi}\ln\lVert x \rVert\Bigr| \\
   &\qquad \le \frac{A}{\lVert x \rVert}
   \end{aligned}
   $$
   이다. $\operatorname{New}$는 [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]이다.
:::

:::english
Notation: $B(p, r)$ and $C(p, r)$ are open and closed balls; the exterior ball condition, regular boundary points, classical solutions, the Perron solution $\operatorname{Per} g$ and weak solutions are as in the entries of this course.

1. (The 120 degree wedge: images fail, conformal maps work) Let $V = \{re^{i\theta} : r > 0,\ 0 < \theta < \frac{2\pi}{3}\}$. (i) For $y \in V$, one cannot cancel the fundamental solution with pole $y$ on $\partial V$ (off the placed points) by adding a constant and real multiples of fundamental solutions at finitely many points outside $V$. (ii) For distinct $z = re^{i\theta}$, $w = te^{i\psi}$ in $V$ with $0 < \theta, \psi < \frac{2\pi}{3}$, the Green's function is
   $$
   \begin{aligned}
   &\mathfrak{G}_V(z, w) \\
   &\ = \frac{1}{4\pi}\ln\frac{N(\theta - \psi)}{N(\theta + \psi)}, \\
   &N(\eta) = r^3 + t^3 \\
   &\qquad\quad - 2(rt)^{3/2}\cos\frac{3\eta}{2},
   \end{aligned}
   $$
   with the sign adapted to $\operatorname{lap} u = f$.
2. (The L-shaped domain: exterior balls and bounded gradients fail, existence holds) Let $\Omega_{\mathrm{L}}$ be the set of $(x, y)$ with $-1 < x, y < 1$ and $x < 0$ or $y > 0$. (i) The exterior ball condition fails at $0$. (ii) Every boundary point is regular. If $f$ is bounded and locally Hölder continuous and $g$ is continuous on $\partial\Omega_{\mathrm{L}}$, there is exactly one function, continuous on the closure and $C^2$ inside, with $-\operatorname{lap} u = f$ in $\Omega_{\mathrm{L}}$ and $u = g$ on the boundary. (iii) The function $w(\rho\cos\theta, \rho\sin\theta) = \rho^{2/3}\sin\frac{2\theta}{3}$ ($0 < \rho$, $0 \le \theta \le \frac{3\pi}{2}$), $w(0) = 0$, is continuous on $\overline{\Omega_{\mathrm{L}}}$, harmonic in $\Omega_{\mathrm{L}}$ and zero on the two sides meeting at $0$, but its gradient is unbounded near $0$.
3. (A ball with a hole: a point hole fails, a ball hole works) Let $n \ge 2$, $\varphi$ continuous on $\partial B(0, 1)$, $\gamma \in \mathbb{R}$. (i) A function harmonic in $B(0, 1) - \{0\}$, continuous on $C(0, 1)$, equal to $\varphi$ on the sphere and to $\gamma$ at $0$ exists if and only if $\gamma = \mathsf{m}(\varphi)$. (ii) For $0 < a < 1$, every continuous function on the boundary of $B(0, 1) - C(0, a)$ is the boundary value of exactly one classical solution.
4. (Lebesgue's spine: classical solutions fail, Perron and weak solutions exist) Let $\Omega \subseteq \mathbb{R}^3$ and $g$ be as in (3) of that entry. There is no classical solution with boundary values $g$. But $\operatorname{Per} g$ is harmonic in $\Omega$, and for every $f \in \mathbf{L}^2(\Omega)$ the Dirichlet problem for $-\operatorname{lap} u = f$ has exactly one weak solution.
5. (Merely continuous data: $C^2$ solutions fail, weak solutions exist) Let $n \ge 2$, $D = B(0, \frac{1}{2})$, and let $f_0$ be the continuous function in (3) of the entry on Hölder continuous data. The Dirichlet problem for $-\operatorname{lap} u = J_Df_0$ has exactly one weak solution $u$. But for no $\delta$ with $0 < \delta \le \frac{1}{2}$ is the restriction of $u$ to $B(0, \delta)$ given by a $C^2$ function on $B(0, \delta)$.
6. (Unbounded domains: uniqueness fails without an extra condition) The following functions are harmonic in the given domain, continuous on its closure, zero on its boundary, and not zero. (i) $x_n$ in $\{x_n > 0\}$, $n \ge 2$; among bounded functions only $0$ remains. (ii) $\sin\frac{\pi x_1}{L}\exp\frac{\pi x_2}{L}$ in the slab $0 < x_1 < L$, $n \ge 2$; among bounded functions only $0$ remains. (iii) $1 - \lVert x \rVert^{2-n}$ in $\mathbb{R}^n - C(0, 1)$, $n \ge 3$, which is bounded; among functions tending to $0$ at infinity only $0$ remains.
7. (Data in the plane: bounded solutions fail, logarithmic growth works) Let $f : \mathbb{R}^2 \to \mathbb{R}$ be locally Hölder continuous and zero outside some ball, with $Q = \int_{\mathbb{R}^2}f \ne 0$. Every $C^2$ function $u$ on $\mathbb{R}^2$ with $-\operatorname{lap} u = f$ is unbounded. One of them is $-\operatorname{New} f$, and there are $A$ and $R_1 \ge 1$ such that for $\lVert x \rVert \ge R_1$
   $$
   \begin{aligned}
   &\Bigl|-\operatorname{New} f(x) + \frac{Q}{2\pi}\ln\lVert x \rVert\Bigr| \\
   &\qquad \le \frac{A}{\lVert x \rVert}.
   \end{aligned}
   $$
:::

## 직관

방법이 막힌다는 말에는 서로 다른 뜻이 섞여 있습니다. 세 가지로 나누어 보면 덜 헷갈립니다.

첫째, 해는 있는데 **그 방법으로 찾지 못하는** 경우입니다. 각이 120도인 쐐기가 그렇습니다. 이등분선에서 벗어난 점을 두 벽에 거듭 반사하면 세 번 만에 쐐기 안의 다른 점이 나와 새 극을 만듭니다. 등각사상 $z^{3/2}$은 쐐기를 반평면으로 펴 주므로 같은 문제를 문제없이 풉니다. L자 영역의 변수분리도 이 부류입니다.

둘째, **찾는 종류의 해가 없는** 경우입니다. 한 점을 뺀 공에서 가운데 점의 온도를 마음대로 정할 수 없고, 르베그의 가시의 끝에서도 그렇습니다. 연속이기만 한 자료에서는 두 번 미분가능한 해가 없습니다. 이때는 해의 뜻을 넓혀야 합니다. 페론 해는 경계값을 몇 점에서 놓아주고, 약한 해는 방정식을 점마다 읽지 않습니다.

셋째, **해가 너무 많은** 경우입니다. 영역이 유계가 아니면 무한대 쪽이 숨은 경계가 됩니다. 거기의 조건을 적지 않은 문제는 아직 다 적지 않은 문제입니다.

구멍의 크기를 보면 둘째 경우가 왜 생기는지 짐작할 수 있습니다. 삼차원의 공에서 가운데에 반지름 $a$인 공을 두고 온도를 $1$로 유지합니다. $a$가 작아지면 그 온도는 바로 옆에서만 느껴지고, $a = 0$이 되면 아무 데서도 느껴지지 않습니다. 아래 예시에서 수로 봅니다.

## 증명

:::idea
막히는 쪽과 되는 쪽을 앞 항목들에서 하나씩 가져와 가정을 확인합니다. 새로 할 일은 셋입니다. L자 영역의 꼭짓점에 바깥 공이 닿지 않는다는 것은 공이 접점의 둘레에서 반평면의 방향을 모두 차지한다는 데서 나오고, (5)에서는 두 번 연속미분가능한 약한 해가 점마다 방정식을 만족한다는 것을 쓰며, (6)의 세 함수는 직접 미분합니다.
:::

:::hint
$0$에 닿는 공의 중심 방향을 $e$라 하십시오. $\langle v, e \rangle > 0$인 방향 $v$로 조금 가면 공의 안입니다.
:::

:::hint
(5)에서 그런 함수 $U$가 있으면 $-U$는 어떤 방정식을 점마다 만족합니까?
:::

:::proof
**(1).** (i)은 [[method-of-images|영상법]]의 (4)이다. (ii)는 [[conformal-mapping-method|등각사상으로 푸는 방법]]의 (4)에 $\beta = \frac{2\pi}{3}$, $\kappa = \frac{3}{2}$을 넣은 것이다.

**(2).** (i) 중심이 $z$이고 반지름이 $R > 0$이며 $\lVert z \rVert = R$인 공 $B(z, R)$가 $\Omega_{\mathrm{L}}$과 만나지 않는다고 하자. $e = z/R$은 단위벡터이다. $\langle v, e \rangle > 0$인 단위벡터 $v$와 $0 < s < 2R\langle v, e \rangle$에서
$$
\begin{aligned}
&\lVert sv - z \rVert^2 \\
&\quad = s^2 - 2sR\langle v, e \rangle + R^2 < R^2
\end{aligned}
$$
이므로 $sv \in B(z, R)$이다. $s < 1$이면 $sv$의 두 좌표는 크기가 $1$보다 작으므로, $sv \notin \Omega_{\mathrm{L}}$이려면 $v_1 \ge 0$이고 $v_2 \le 0$이어야 한다. 그런데 $\langle v, e \rangle > 0$인 단위벡터 $v$ 전체는 길이가 $\pi$인 열린 호이고, $v_1 \ge 0$, $v_2 \le 0$인 단위벡터 전체는 길이가 $\frac{\pi}{2}$인 호이므로 앞의 것은 뒤의 것에 포함되지 않는다. 모순이다.

(ii) $\Omega_{\mathrm{L}}$의 여집합은 닫힌 반평면 $\{x \le -1\}$, $\{x \ge 1\}$, $\{y \le -1\}$, $\{y \ge 1\}$과 닫힌 사분면 $\{x \ge 0,\ y \le 0\}$의 합집합이다. 모두 내부가 공집합이 아닌 볼록집합이므로 [[exterior-cone-condition|바깥 원뿔 조건]]의 (3)의 (ii)에 의해 모든 경계점은 정칙이다. 뒤의 주장은 [[dirichlet-problem-for-continuous-data|연속인 자료의 디리클레 문제]]의 (2)를 자료 $-f$, $g$에 쓴 것이다.

(iii)은 [[poisson-equation-numerical-examples|푸아송 방정식의 수치 계산 예]]의 (4)이다.

**(3).** (i)은 [[removable-singularity-in-rn|ℝⁿ 의 조화함수의 제거가능 특이점]]의 (2)에서 $p = 0$, $R = 1$인 경우이다. (ii) $B(0, 1)$은 볼록하므로 [[classical-solvability-of-the-poisson-problem|푸아송 방정식의 고전적 해의 존재]]의 (1)의 (iii)에 의해 $B(0, 1) - C(0, a)$는 모든 경계점에서 바깥 공 조건을 만족하고, [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]의 (6)을 쓸 수 있다.

**(4).** 고전적 해가 없다는 것은 르베그의 가시의 (3)이고, $\operatorname{Per} g$가 조화라는 것은 페론의 방법의 (1)이다. $\Omega$는 유계이므로 디리클레 문제의 약한 해의 (2)에 의해 약한 해는 정확히 하나 있다.

**(5).** $f_0$은 연속이다. $\lVert x \rVert < \frac{1}{2}$이면 $|\ln\lVert x \rVert| > \ln2$이므로 $|f_0| \le \frac{n+2}{\ln2} + \frac{1}{(\ln2)^2}$이고 $f_0$은 유계이다. 따라서 $f_0$은 $D$에서 제곱적분가능하고, 디리클레 문제의 약한 해의 (2)에 의해 $u$는 정확히 하나 있다.

$B = B(0, \delta)$에서 $u$의 제한이 $J_BU$인 두 번 연속미분가능한 $U : B \to \mathbb{R}$가 있다고 하자. 디리클레 문제의 약한 해의 (5)의 (i)에 의해 $J_BU$는 $B$에서 $-\operatorname{lap} u = J_Bf_0$을 약한 꼴로 만족하고 $\mathbf{H}^1(B)$의 원소이다. [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (2)에 의해 $B$의 모든 점에서 $-\operatorname{lap} U = f_0$이다. 그러면 $-U$는 $B(0, \delta)$에서 두 번 연속미분가능하고 $\operatorname{lap}(-U) = f_0$이므로 횔더 연속인 자료와 푸아송 방정식의 (3)에 어긋난다.

**(6).** (i) $x_n$은 일차식이므로 조화이다. 유계이면 [[green-function-of-the-half-space|반공간의 그린 함수와 푸아송 핵]]의 (3)에서 $g = 0$인 해가 하나뿐이므로 $0$이다. (ii) $\partial_1\partial_1$은 이 함수에 $-\frac{\pi^2}{L^2}$을, $\partial_2\partial_2$는 $\frac{\pi^2}{L^2}$을 곱하고 나머지 이계 편도함수의 합은 $0$이므로 조화이다. $x_1 = 0$과 $x_1 = L$에서 $0$이다. 유계일 때의 유일성은 [[images-in-a-slab|판 사이의 영상]]의 (5)이다. (iii) $\lVert x \rVert^{2-n}$은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 실수배이므로 $\mathbb{R}^n - \{0\}$에서 조화이다. 이 함수의 값은 $E$에서 $0$과 $1$ 사이이고 $\lVert x \rVert = 1$에서 $0$이다. $B(0, 1)$은 $E$와 만나지 않으므로 $E$는 모든 경계점에서 바깥 공 조건을 만족하고, 장벽과 정칙인 경계점의 (4)에 의해 경계점은 모두 정칙이다. [[exterior-dirichlet-problem|바깥 문제와 용량]]의 (1)을 $g = 0$에 쓰면 $0$으로 가는 해는 $0$뿐이다.

**(7).** $-\operatorname{lap} u = f$인 유계 함수 $u$가 있으면 $-u$는 $\operatorname{lap}(-u) = f$인 유계 함수이므로 [[newtonian-potential-at-infinity|무한대에서의 뉴턴 퍼텐셜]]의 (2)의 (ii)에 의해 $Q = 0$이어야 한다. 그 (2)에 의해 $-\operatorname{New} f$는 $-\operatorname{lap} u = f$의 해이다. $f$가 $C(0, R)$ 밖에서 $0$이라 하자. $\operatorname{New} f$는 $f$를 $B(0, R + 1)$로 제한한 것의 퍼텐셜이므로 그 (1)을 $n = 2$와 반지름 $R + 1$로 쓰면, $\lVert x \rVert \ge 2(R + 1)$에서 $|\operatorname{New} f(x) - Q\,\mathfrak{v}(x)|$는 $\lVert x \rVert^{-1}$의 상수배 이하이다. $n = 2$에서 $\mathfrak{v}(x) = \frac{1}{2\pi}\ln\lVert x \rVert$이므로 $R_1 = 2(R + 1)$로 두면 된다.
:::

## 예시와 반례

:::example[막히는 방법과 되는 방법의 짝]
진술의 일곱 경우를 한 표로 적습니다.

| 문제 | 막히는 것 | 되는 것 |
|---|---|---|
| (1) 각이 120도인 쐐기 | 유한 개의 영상 | 등각사상 $z^{3/2}$ |
| (2) L자 영역 | 바깥 공 조건, 유계인 기울기 | 바깥 원뿔 조건으로 얻는 해, 수치 계산 |
| (3) 한 점을 뺀 공 | 그 점의 값을 마음대로 주는 것 | 작은 공을 빼면 모든 경계값 |
| (4) 르베그의 가시 | 고전적 해 | 페론 해, 약한 해 |
| (5) 연속이기만 한 오른쪽 | 두 번 연속미분가능한 해 | 약한 해 |
| (6) 반공간, 판, 공의 바깥 | 경계값만으로 하는 유일성 | 유계이거나 $0$으로 간다는 조건을 더한 유일성 |
| (7) 총량이 $0$이 아닌 평면의 자료 | 유계인 해 | 로그로 커지는 뉴턴 퍼텐셜 |

어느 줄에서도 모든 방법이 한꺼번에 막히지는 않습니다.
:::

:::example[벌어진 각으로 가르기]
평면의 쐐기에서 벌어진 각을 $\beta$라 하고 $\kappa = \frac{\pi}{\beta}$라 합시다. $\rho^\kappa\sin(\kappa\theta)$는 두 변에서 $0$인 조화함수이고 그 기울기의 크기는 $\kappa\rho^{\kappa-1}$입니다.

| $\beta$ | $\kappa$ | 영상법 | 이 함수의 기울기 |
|---|---|---|---|
| $\frac{\pi}{2}$ | $2$ | 된다 ($m = 2$) | 꼭짓점에서 $0$으로 간다 |
| $\frac{2\pi}{3}$ | $\frac{3}{2}$ | 안 된다 | 꼭짓점에서 $0$으로 간다 |
| $\pi$ | $1$ | 된다 (반평면) | 상수 |
| $\frac{3\pi}{2}$ | $\frac{2}{3}$ | $\frac{\pi}{m}$ 꼴이 아니다 | 유계가 아니다 |

[[method-of-images|영상법]]의 (5)가 주는 식은 $\kappa$가 정수일 때의 것이고, 기울기가 커지는지는 $\kappa$가 $1$보다 작은지에 걸립니다. 두 물음은 서로 다릅니다. 각이 $\frac{2\pi}{3}$이면 영상법은 막히지만 이 함수의 기울기는 유계입니다.
:::

:::example[L자 영역의 값을 정사각형 둘로 누르기]
$\Omega_{\mathrm{L}}$에서 $-\operatorname{lap} u = 1$, 경계에서 $u = 0$인 해의 점 $q = (-\frac{1}{2}, \frac{1}{2})$에서의 값을 어림합시다. 변수분리로는 식을 얻지 못하지만 해는 (2)의 (ii)에 의해 있습니다.

$(-1, 0) \times (0, 1)$은 $\Omega_{\mathrm{L}}$에 포함되는 정사각형이고 $q$가 그 가운데입니다. $(-1, 1)^2$은 $\Omega_{\mathrm{L}}$을 포함하는 정사각형입니다. 두 정사각형에서 경계값이 $0$인 해를 $u_1$, $u_2$라 하면 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]에 의해 겹치는 곳에서 $u_1 \le u \le u_2$입니다. 정사각형의 해는 [[one-poisson-problem-by-several-methods|푸아송 방정식 한 문제를 여러 방법으로 풀기]]의 (1)의 홑급수로 계산합니다. $u_1(q) \approx 0.0737$이고, $u_2$는 단위 정사각형의 해를 두 배로 늘여 $4$를 곱한 것이므로 $u_2(q) \approx 0.1811$입니다.

5점 차분법의 값은 간격 $\frac{1}{16}$, $\frac{1}{64}$, $\frac{1}{128}$에서 차례로 $0.1305$, $0.1310$, $0.1310$이고 두 수 사이에 들어 있습니다.
:::

:::example[구멍을 줄이기]
$n = 3$이고 $B(0, 1) - C(0, a)$에서 안쪽 구면의 값이 $1$, 바깥 구면의 값이 $0$인 조화함수는
$$
u_a(x) = \frac{1/\lVert x \rVert - 1}{1/a - 1}
$$
입니다. $\lVert x \rVert = \frac{1}{2}$에서의 값은 $\frac{a}{1 - a}$입니다.

| $a$ | $0.1$ | $0.01$ | $0.001$ |
|---|---|---|---|
| $\lVert x \rVert = \frac{1}{2}$에서의 값 | $0.1111$ | $0.0101$ | $0.0010$ |

$a$가 $0$으로 가면 $0$이 아닌 모든 점에서 $u_a$는 $0$으로 갑니다. 한 점에만 준 값 $1$은 안쪽에서 보이지 않습니다. (3)의 (i)에서 $\varphi = 0$이면 $\gamma = 0$일 때만 풀린다는 것과 맞습니다.
:::

:::counterexample[오목한 꼭짓점이 있어도 기울기가 유계인 해]
$\Omega_{\mathrm{L}}$에서 $u(x, y) = xy$는 조화이고 $0$에서 만나는 두 변, 곧 $y = 0$, $x > 0$인 변과 $x = 0$, $y < 0$인 변에서 $0$입니다. 기울기 $(y, x)$는 유계입니다. (2)의 (iii)은 기울기가 유계가 아닌 해가 **있다**는 말이지, 이 영역의 모든 해가 그렇다는 말이 아닙니다.
:::

:::counterexample[무한대의 조건 하나로는 모자란 바깥]
삼차원의 공의 바깥에서 반공간처럼 "유계"만 더하면 어떻게 될까요? (6)의 (iii)의 $1 - \frac{1}{\lVert x \rVert}$은 유계이고 경계에서 $0$이지만 $0$이 아닙니다. 그래서 유일성이 없습니다. 어떤 무한대의 조건이 필요한지는 영역마다 따로 보아야 합니다.
:::

## 확인 질문

:::check[벌어진 각이 $\frac{2\pi}{5}$ 인 쐐기에서는 영상법을 쓸 수 있나요?]
[[method-of-images|영상법]]의 절차는 벌어진 각이 $\frac{\pi}{m}$일 때를 위한 것이고 $\frac{2\pi}{5} = \frac{\pi}{5/2}$는 그 꼴이 아닙니다. 이등분선에서 벗어난 점을 두 벽에 번갈아 반사하면 다섯 번 만에 쐐기 안의 다른 점이 나오므로 둘째 단계에서 멈춥니다. 이등분선 위의 점은 다섯 번 만에 제자리로 돌아오는데, 홀수 번이라 부호가 맞지 않습니다. 등각사상 $z^{5/2}$은 이 쐐기를 상반평면으로 보내므로 그린 함수는 등각사상으로 푸는 방법의 (4)로 적습니다.
:::

:::check[(4)의 영역에서 경계값을 $g$ 대신 상수 $2$ 로 주면 고전적 해가 있나요?]
있습니다. 상수함수 $2$가 해입니다. 정칙이 아닌 경계점이 있다는 것은 해가 없는 경계값이 **적어도 하나** 있다는 뜻이고, 모든 경계값에서 실패한다는 뜻이 아닙니다.
:::

:::check[(7)에서 $Q = 0$ 이면 어떻게 되나요?]
무한대에서의 뉴턴 퍼텐셜의 (2)의 (ii)에 의해 유계인 해가 있고, 그것은 정확히 $-\operatorname{New} f$에 상수를 더한 것입니다. 그 가운데 무한대에서 $0$으로 가는 것은 $-\operatorname{New} f$ 하나뿐입니다.
:::
