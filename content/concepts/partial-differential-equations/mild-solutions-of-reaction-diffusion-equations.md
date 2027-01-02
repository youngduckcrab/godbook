---
title: "적분방정식의 해: 짧은 시간의 존재와 유일성"
title_en: "Mild Solutions of Reaction–Diffusion Equations: Short-Time Existence and Uniqueness"
aliases: [반응확산 방정식의 적분방정식의 해, 반응확산 방정식의 국소 존재, 반응확산 방정식의 국소 존재와 유일성, mild solution, mild solution of a semilinear heat equation, local existence for reaction-diffusion equations]
kind: theorem
field: partial-differential-equations
msc: ["35K57", "35K58", "35A01", "35A02"]
level: grad
summary: 반응항이 국소 립시츠인 반응확산 방정식과 연립방정식은 유계인 연속함수에서 출발하는 적분방정식의 해를 짧은 시간 동안 정확히 하나 갖는다. 그 시간은 처음 값의 크기만으로 정해지고, 해는 처음 값에 연속으로 의존하며, 처음 값의 대칭을 그대로 물려받는다.
requires: [reaction-diffusion-equation, euclidean-metric-on-rn, continuous-map, integral-on-an-open-set, initial-value-problem-on-rn, inhomogeneous-heat-equation-on-rn, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, orthogonal-matrix, comparison-for-semilinear-heat-equations, space-of-bounded-functions-is-banach, closed-subset-of-complete-space, contraction-mapping, banach-fixed-point-theorem, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, change-of-variables]
proof: full
sources:
  - ref: castillo-freire-loayza-abstract-semilinear-heat
    loc: "2절 Definition 1, Definition 2 (p.8), Proposition 3 과 그 증명 (pp.9–10)"
    checked: original
    note: "출처는 측도공간 위의 일반 반군에서 적분방정식 (7)의 0 이상인 해를 정하고, 바나흐 고정점 정리로 짧은 시간의 존재를, 그론월 부등식으로 유일성을 보인다. 이 항목은 ℝⁿ 의 열핵과 유계인 연속함수로 바꾸고 해의 부호를 가정하지 않으며 연립방정식을 함께 다룬다. (1)–(5)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$, $m$은 자연수이고 $T > 0$이다. $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, $y = (y_1, \dots, y_m) \in \mathbb{R}^m$에는 $|y| = \max_i |y_i|$를 쓴다. 연속은 [[continuous-map|위상공간 사이의 연속함수]], 상자마다 적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다.

**열흐름의 기호.** $\varphi : \mathbb{R}^n \to \mathbb{R}$가 유계이고 상자마다 적분가능할 때, $t > 0$에서 $\varphi$의 [[initial-value-problem-on-rn|열핵 적분]]을
$$
(\mathsf{H}_t\varphi)(x) = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(x - y)\,\varphi(y)\,dy
$$
로 쓰고 $\mathsf{H}_0\varphi = \varphi$로 둔다. $d > 0$이고 $g : \mathbb{R}^n \times [0, T] \to \mathbb{R}$가 유계인 연속함수일 때
$$
\mathsf{W}^d[g](x, t) = \int_0^t \bigl(\mathsf{H}_{d(t - s)}g(\cdot, s)\bigr)(x)\,ds
$$
로 쓰고 $\mathsf{W}[g] = \mathsf{W}^1[g]$라 한다. 다음 셋을 되풀이해 쓴다.

- (가) $\varphi \le \psi$이면 $\mathsf{H}_t\varphi \le \mathsf{H}_t\psi$이고, $|\varphi| \le B$이면 $|\mathsf{H}_t\varphi| \le B$이며, $\mathsf{H}_s\mathsf{H}_t\varphi = \mathsf{H}_{s + t}\varphi$이다. $\varphi$가 연속이면 $(x, t)$에서의 값이 $(\mathsf{H}_t\varphi)(x)$인 함수는 $\mathbb{R}^n \times [0, \infty)$에서 연속이다.
- (나) $\mathsf{W}^d[g]$는 $\mathbb{R}^n \times [0, T]$에서 연속이다. 연속함수 $a : [0, T] \to [0, \infty)$가 모든 점에서 $|g(y, s)| \le a(s)$를 만족하면 $|\mathsf{W}^d[g](x, t)| \le \int_0^t a$이다.
- (다) $g_d(y, \sigma) = g(y, \sigma/d)$로 두면 $0 \le t \le T$에서 $\mathsf{W}^d[g](x, t) = \frac{1}{d}\,\mathsf{W}[g_d](x, dt)$이다.

**적분방정식의 해.** $f = (f_1, \dots, f_m) : \mathbb{R}^m \to \mathbb{R}^m$은 **국소 립시츠**이다. 곧 모든 $R > 0$에 대하여 실수 $\mathcal{L}_R \ge 0$이 있어 $|y|, |z| \le R$이면 $|f(y) - f(z)| \le \mathcal{L}_R|y - z|$이다($m = 1$이면 [[comparison-for-semilinear-heat-equations|반응항이 있는 방정식의 비교 원리]]의 것). $d_1, \dots, d_m > 0$이고 $u_0 : \mathbb{R}^n \to \mathbb{R}^m$은 유계인 연속함수이다. [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u) \quad (1 \le i \le m)
$$
에 대하여, 유계인 연속함수 $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}^m$이 모든 $i$와 모든 점 $(x, t)$에서
$$
\begin{aligned}
u_i(x, t) &= (\mathsf{H}_{d_it}u_{0,i})(x) \\
&\quad + \mathsf{W}^{d_i}[f_i(u)](x, t)
\end{aligned}
$$
를 만족할 때 $u$를 $[0, T]$에서 처음 값이 $u_0$인 **적분방정식의 해**(mild solution)라 한다. 미분가능하다는 말은 이 정의에 없다.

1. (**짧은 시간의 존재**) 모든 $x$에서 $|u_0(x)| \le M$이라 하자. $|y| \le M + 1$에서 $|f(y)|$의 최댓값을 $A$, $\mathcal{L} = \mathcal{L}_{M + 1}$이라 하고
   $$
   \begin{aligned}
   &T(M) \\
   &\ = \min\Bigl\{\frac{1}{1 + A},\ \frac{1}{2(1 + \mathcal{L})}\Bigr\}
   \end{aligned}
   $$
   로 두면, $[0, T(M)]$에서 처음 값이 $u_0$인 적분방정식의 해 $u$가 있고 $|u| \le M + 1$이다. $T(M)$은 $f$와 $M$만으로 정해진다.
2. (**유일성**) 어떤 $T > 0$에서도 $[0, T]$에서 처음 값이 $u_0$인 적분방정식의 해는 많아야 하나이다.
3. (**처음 값에 대한 의존**) $u$, $v$가 $[0, T]$에서 처음 값이 $u_0$, $v_0$인 적분방정식의 해이고 $|u|, |v| \le R$이면, $\mathbb{R}^n \times [0, T]$에서
   $$
   \begin{aligned}
   &|u(x, t) - v(x, t)| \\
   &\ \le 2e^{2\mathcal{L}_Rt}\sup_{y \in \mathbb{R}^n} |u_0(y) - v_0(y)|
   \end{aligned}
   $$
   이다.
4. (**다시 시작하기와 잇기**) $\tau, T_1 > 0$이고 $u$가 $[0, \tau]$에서 처음 값이 $u_0$인 적분방정식의 해라 하자.
   - (i) $0 < \tau_1 < \tau$이면 $u(x, \tau_1 + t)$는 $[0, \tau - \tau_1]$에서 처음 값이 $u(\cdot, \tau_1)$인 적분방정식의 해이다.
   - (ii) $v$가 $[0, T_1]$에서 처음 값이 $u(\cdot, \tau)$인 적분방정식의 해이면, $t \le \tau$에서는 $u(x, t)$, $t \ge \tau$에서는 $v(x, t - \tau)$인 함수는 $[0, \tau + T_1]$에서 처음 값이 $u_0$인 적분방정식의 해이다.
5. (**대칭은 보존된다**) $u$가 $[0, T]$에서 처음 값이 $u_0$인 적분방정식의 해라 하자.
   - (i) $P$가 $n \times n$ [[orthogonal-matrix|직교행렬]]이고 $b \in \mathbb{R}^n$이면 $u(Px + b, t)$는 처음 값이 $u_0(Px + b)$인 적분방정식의 해이다. 따라서 모든 $x$에서 $u_0(Px + b) = u_0(x)$이면 모든 $(x, t)$에서 $u(Px + b, t) = u(x, t)$이다. 평행이동, 좌표의 부호 바꾸기, 회전, 주기가 모두 이 꼴이다.
   - (ii) 모든 $y$에서 $f(-y) = -f(y)$이면 $-u$는 처음 값이 $-u_0$인 적분방정식의 해이다.
:::

:::english
Let $n, m$ be natural numbers and $T > 0$. Give $\mathbb{R}^n$ the Euclidean metric and write $|y| = \max_i |y_i|$ for $y \in \mathbb{R}^m$.

**Notation for the heat flow.** For bounded $\varphi : \mathbb{R}^n \to \mathbb{R}$, integrable on every box, let $\mathsf{H}_t\varphi$ ($t > 0$) be its heat integral, $(\mathsf{H}_t\varphi)(x) = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi t}(x - y)\varphi(y)\,dy$, and $\mathsf{H}_0\varphi = \varphi$. For $d > 0$ and a bounded continuous $g : \mathbb{R}^n \times [0, T] \to \mathbb{R}$ let $\mathsf{W}^d[g](x, t) = \int_0^t (\mathsf{H}_{d(t - s)}g(\cdot, s))(x)\,ds$ and $\mathsf{W}[g] = \mathsf{W}^1[g]$. Three facts are used repeatedly.

- (a) If $\varphi \le \psi$ then $\mathsf{H}_t\varphi \le \mathsf{H}_t\psi$; if $|\varphi| \le B$ then $|\mathsf{H}_t\varphi| \le B$; $\mathsf{H}_s\mathsf{H}_t\varphi = \mathsf{H}_{s+t}\varphi$. If $\varphi$ is continuous, $(x, t) \mapsto (\mathsf{H}_t\varphi)(x)$ is continuous on $\mathbb{R}^n \times [0, \infty)$.
- (b) $\mathsf{W}^d[g]$ is continuous on $\mathbb{R}^n \times [0, T]$. If a continuous $a : [0, T] \to [0, \infty)$ satisfies $|g(y, s)| \le a(s)$ everywhere, then $|\mathsf{W}^d[g](x, t)| \le \int_0^t a$.
- (c) With $g_d(y, \sigma) = g(y, \sigma/d)$ we have $\mathsf{W}^d[g](x, t) = \frac{1}{d}\mathsf{W}[g_d](x, dt)$ for $0 \le t \le T$.

**Mild solutions.** Let $f = (f_1, \dots, f_m) : \mathbb{R}^m \to \mathbb{R}^m$ be **locally Lipschitz**: for every $R > 0$ there is a real $\mathcal{L}_R \ge 0$ with $|f(y) - f(z)| \le \mathcal{L}_R|y - z|$ whenever $|y|, |z| \le R$. Let $d_1, \dots, d_m > 0$ and let $u_0 : \mathbb{R}^n \to \mathbb{R}^m$ be bounded and continuous. For the system $\partial_tu_i = d_i\operatorname{lap} u_i + f_i(u)$, a bounded continuous $u : \mathbb{R}^n \times [0, T] \to \mathbb{R}^m$ is a **mild solution** on $[0, T]$ with initial value $u_0$ if $u_i(x, t) = (\mathsf{H}_{d_it}u_{0,i})(x) + \mathsf{W}^{d_i}[f_i(u)](x, t)$ for all $i$ and all $(x, t)$. No differentiability is part of the definition.

1. (**Short-time existence**) Let $|u_0| \le M$, let $A$ be the maximum of $|f(y)|$ over $|y| \le M + 1$, $\mathcal{L} = \mathcal{L}_{M+1}$ and $T(M) = \min\{\frac{1}{1 + A}, \frac{1}{2(1 + \mathcal{L})}\}$. Then there is a mild solution $u$ on $[0, T(M)]$ with initial value $u_0$, and $|u| \le M + 1$. The time $T(M)$ depends only on $f$ and $M$.
2. (**Uniqueness**) For every $T > 0$ there is at most one mild solution on $[0, T]$ with initial value $u_0$.
3. (**Dependence on the initial value**) If $u, v$ are mild solutions on $[0, T]$ with initial values $u_0, v_0$ and $|u|, |v| \le R$, then $|u(x, t) - v(x, t)| \le 2e^{2\mathcal{L}_Rt}\sup_y |u_0(y) - v_0(y)|$ on $\mathbb{R}^n \times [0, T]$.
4. (**Restarting and pasting**) Let $\tau, T_1 > 0$ and let $u$ be the mild solution on $[0, \tau]$ with initial value $u_0$.
   - (i) If $0 < \tau_1 < \tau$, then $u(x, \tau_1 + t)$ is a mild solution on $[0, \tau - \tau_1]$ with initial value $u(\cdot, \tau_1)$.
   - (ii) If $v$ is a mild solution on $[0, T_1]$ with initial value $u(\cdot, \tau)$, then the function equal to $u(x, t)$ for $t \le \tau$ and to $v(x, t - \tau)$ for $t \ge \tau$ is a mild solution on $[0, \tau + T_1]$ with initial value $u_0$.
5. (**Symmetries are preserved**) Let $u$ be the mild solution on $[0, T]$ with initial value $u_0$.
   - (i) If $P$ is an orthogonal $n \times n$ matrix and $b \in \mathbb{R}^n$, then $u(Px + b, t)$ is the mild solution with initial value $u_0(Px + b)$. Hence if $u_0(Px + b) = u_0(x)$ for all $x$, then $u(Px + b, t) = u(x, t)$ for all $(x, t)$. Translations, sign changes of coordinates, rotations and periods are all of this form.
   - (ii) If $f(-y) = -f(y)$ for all $y$, then $-u$ is the mild solution with initial value $-u_0$.
:::

## 직관

열원이 미리 주어진 문제는 이미 풀 줄 압니다. 처음 온도를 시간 $t$만큼 퍼뜨리고, 시각 $s$에 생긴 열을 남은 시간 $t - s$만큼 퍼뜨려 모두 더합니다. 반응확산 방정식에서는 열원이 $f(u)$이고, 이것을 알려면 해 $u$를 먼저 알아야 합니다. 그래서 식의 양쪽에 $u$가 들어 있는 적분방정식이 남습니다.

아무 함수를 오른쪽에 넣고, 나온 함수를 다시 오른쪽에 넣는 일을 되풀이합니다. 퍼뜨리는 일은 크기를 키우지 않고, 반응을 더하는 일에는 시간의 길이가 곱해집니다. 그래서 시간이 짧으면 두 어림의 차가 걸음마다 절반 이하로 줄고 한 함수로 모입니다. 얼마나 짧아야 하는지는 값의 크기가 $M + 1$ 이하인 동안 $f$가 얼마나 크고 얼마나 가파른지로 정해집니다. 처음 값의 모양이나 기울기는 들어가지 않습니다.

이 방정식을 먼저 쓰는 까닭은 미분이 없기 때문입니다. 연속이고 유계인 함수들 안에서 고정점을 찾으면 되고, 그 함수가 정말로 미분되는지는 해를 얻은 뒤에 따로 물을 수 있습니다.

## 증명

:::idea
오른쪽을 사상으로 보고 유계인 연속함수의 닫힌 공에서 축소 사상임을 보인다. 유일성과 연속 의존에는 $e^{-2\mathcal{L}t}$를 곱한 차의 상한을 쓴다. 이 무게 덕분에 시간이 길어도 적분이 그 상한의 절반을 넘지 못한다.
:::

:::hint
$0 \le t \le T$일 때 $\int_0^t \mathcal{L}e^{-2\mathcal{L}(t - s)}\,ds$는 $\mathcal{L}$과 $t$에 관계없이 얼마 이하인가?
:::

:::hint
다시 시작하기에서는 이미 더한 열을 시간 $t$만큼 더 퍼뜨린 것과, 더 퍼뜨린 열을 더한 것이 같아야 한다. 두 적분의 순서를 바꿀 수 있는지 확인한다.
:::

:::proof
**(가)–(다)의 증명.** (가) 크기와 반군의 식은 [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (4), (5)이고($s$나 $t$가 $0$이면 정의이다), 순서는 그 (4)를 $\psi - \varphi \ge 0$에 쓴 것이다. 연속은 그 (1)과 (2)이다.

(다) $\mathsf{W}[g_d](x, dt) = \int_0^{dt} (\mathsf{H}_{dt - \sigma}g(\cdot, \sigma/d))(x)\,d\sigma$에서 $\sigma = ds$로 [[change-of-variables|치환적분]]하면 $d\,\mathsf{W}^d[g](x, t)$이다. 두 피적분함수가 연속이라는 것은 [[inhomogeneous-heat-equation-on-rn|ℝⁿ 의 뒤아멜 원리]]의 (1)이다.

(나) $d = 1$일 때의 연속은 뒤아멜 원리의 (1)이고, 일반의 $d$는 (다)에서 나온다. $|g(\cdot, s)| \le a(s)$이면 (가)에 의해 피적분함수의 크기는 $a(s)$ 이하이므로 어림이 나온다.

**1의 증명.** $|y| \le M + 1$인 $y$ 전체는 [[heine-borel-in-rn|콤팩트]]이고 $f$는 연속이므로 $A$가 [[extreme-value-theorem-for-compact-spaces|있다]]. $S = T(M)$, $Z = \mathbb{R}^n \times [0, S]$라 하자. 유계인 연속함수 $u : Z \to \mathbb{R}^m$을 $(z, i)$에서의 값이 $u_i(z)$인 $Z \times \{1, \dots, m\}$ 위의 실함수로 보면($\{1, \dots, m\}$에는 이산 위상을 준다), 이런 함수 전체는 고른 노름 $\lVert u \rVert_\infty = \sup |u|$로 [[space-of-bounded-functions-is-banach|바나흐 공간]]이다. $|u| \le M + 1$인 것 전체의 집합 $X$는 닫힌 공이므로 [[closed-subset-of-complete-space|완비]]이고, 영함수가 들어 있어 공집합이 아니다.

$u \in X$에 대하여 $\Phi(u)_i(x, t) = (\mathsf{H}_{d_it}u_{0,i})(x) + \mathsf{W}^{d_i}[f_i(u)](x, t)$로 두자. $f_i(u)$는 연속이고 $|f_i(u)| \le A$이다. (가)와 (나)에 의해 $\Phi(u)$는 연속이고 $|\Phi(u)| \le M + SA \le M + 1$이므로 $\Phi(u) \in X$이다. $u, v \in X$이면 $|f_i(u) - f_i(v)| \le \mathcal{L}\lVert u - v \rVert_\infty$이고 $\mathsf{W}^{d_i}$는 선형이므로 (나)에 의해
$$
\begin{aligned}
\lVert \Phi(u) - \Phi(v) \rVert_\infty &\le S\mathcal{L}\,\lVert u - v \rVert_\infty \\
&\le \tfrac{1}{2}\lVert u - v \rVert_\infty
\end{aligned}
$$
이다. 곧 $\Phi$는 [[contraction-mapping|축소 사상]]이고, [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $\Phi(u) = u$인 $u \in X$가 있다. 이것이 구하는 해이다.

**3의 증명.** $\mathcal{L} = \mathcal{L}_R$, $D = \sup |u_0 - v_0|$라 하고
$$
N = \sup_{\mathbb{R}^n \times [0, T]} e^{-2\mathcal{L}t}|u(x, t) - v(x, t)|
$$
로 두자. $u$, $v$가 유계이므로 $N$은 실수이다. 모든 $(y, s)$에서 $|f_i(u) - f_i(v)| \le \mathcal{L}|u - v| \le \mathcal{L}Ne^{2\mathcal{L}s}$이므로 (가)와 (나)에 의해
$$
\begin{aligned}
&|u_i(x, t) - v_i(x, t)| \\
&\quad \le D + \int_0^t \mathcal{L}Ne^{2\mathcal{L}s}\,ds \\
&\quad \le D + \frac{N}{2}e^{2\mathcal{L}t}
\end{aligned}
$$
이다($\mathcal{L} = 0$이면 적분은 $0$이다). $e^{-2\mathcal{L}t} \le 1$을 곱하고 $i$와 $(x, t)$에 대하여 상한을 잡으면 $N \le D + \frac{N}{2}$, 곧 $N \le 2D$이다.

**2의 증명.** 같은 처음 값의 두 해 $u$, $v$는 유계이므로 $|u|, |v| \le R$인 $R > 0$이 있다. (3)에서 $D = 0$이므로 $u = v$이다.

**4의 증명.** 먼저 적분의 순서를 바꾼다. $g : \mathbb{R}^n \times [0, \tau] \to \mathbb{R}$가 연속이고 $|g| \le A$이며 $d > 0$이라 하자. $\sigma > 0$이면
$$
\begin{aligned}
&\bigl(\mathsf{H}_{d\sigma}\mathsf{W}^d[g](\cdot, \tau)\bigr)(x) \\
&= \int_0^\tau \bigl(\mathsf{H}_{d(\sigma + \tau - s)}g(\cdot, s)\bigr)(x)\,ds
\end{aligned} \quad (\ast)
$$
이다. 왼쪽은 $y$와 $s$에서의 값이
$$
\mathsf{K}^n_{4\pi d\sigma}(x - y)\,\bigl(\mathsf{H}_{d(\tau - s)}g(\cdot, s)\bigr)(y)
$$
인 함수를 $s$로, 다음에 $y$로 적분한 것이다. 이 함수는 $\mathbb{R}^n \times (0, \tau)$에서 연속이고, 그 크기는 $A\,\mathsf{K}^n_{4\pi d\sigma}(x - y)$ 이하이다. [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)에 의해 두 순서 모두에서 단면 조건이 성립하고($y$를 먼저 정할 때는 콤팩트 상자에서 $\mathsf{K}^n_{4\pi d\sigma}(x - \cdot)$의 최댓값으로, $s$를 먼저 정할 때는 이 핵 자신으로 누른다), 크기의 적분은 $\tau A$ 이하이다. 그래서 그 항목의 (2)와 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)에 의해 두 반복적분은 같다. $y$로 먼저 적분하면 (가)의 반군의 식에 의해 $(\ast)$의 오른쪽이다. 유계인 연속함수의 $(0, \tau)$ 위의 적분이 보통의 적분과 같다는 것은 열린집합 위의 적분의 (8)이다.

(ii) $w$를 이은 함수라 하자. $v(x, 0) = u(x, \tau)$이므로 $w$는 잘 정해지고 연속이며 유계이다. $t \le \tau$에서 $w = u$이므로 식이 성립한다. $t = \tau + \sigma$, $\sigma > 0$이라 하자. $g = f_i(w)$, $d = d_i$로 쓰면 $v$의 식은
$$
\begin{aligned}
w_i(x, t) &= \bigl(\mathsf{H}_{d\sigma}u_i(\cdot, \tau)\bigr)(x) \\
&\quad + \int_\tau^{t} \bigl(\mathsf{H}_{d(t - s)}g(\cdot, s)\bigr)(x)\,ds
\end{aligned}
$$
이다. $u_i(\cdot, \tau) = \mathsf{H}_{d\tau}u_{0,i} + \mathsf{W}^d[g](\cdot, \tau)$를 넣으면 첫 항은 (가)와 $(\ast)$에 의해
$$
\begin{aligned}
&(\mathsf{H}_{dt}u_{0,i})(x) \\
&\quad + \int_0^\tau \bigl(\mathsf{H}_{d(t - s)}g(\cdot, s)\bigr)(x)\,ds
\end{aligned}
$$
이다. 더하면 $w_i(x, t) = (\mathsf{H}_{dt}u_{0,i})(x) + \mathsf{W}^d[g](x, t)$이다.

(i) $\tau$의 자리에 $\tau_1$을 쓴다. $0 < \sigma \le \tau - \tau_1$, $t = \tau_1 + \sigma$라 하고 위의 계산을 거꾸로 읽는다. 곧 $u_i(x, t) = (\mathsf{H}_{dt}u_{0,i})(x) + \mathsf{W}^d[g](x, t)$의 적분을 $[0, \tau_1]$과 $[\tau_1, t]$로 나누면 처음 값과 첫 적분의 합은 $(\mathsf{H}_{d\sigma}u_i(\cdot, \tau_1))(x)$이고, 나머지 적분은 $s = \tau_1 + s'$로 치환하면 $f_i(u(\cdot, \tau_1 + \cdot))$의 $\mathsf{W}^d$이다.

**5의 증명.** (i) $\varphi$가 유계이고 상자마다 적분가능하며 $\varphi^*(x) = \varphi(Px + b)$라 하자. $\lVert Px - Py \rVert = \lVert x - y \rVert$이므로 변수를 $z = Py + b$로 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5), $|\det P| = 1$)
$$
(\mathsf{H}_t\varphi^*)(x) = (\mathsf{H}_t\varphi)(Px + b)
$$
이다. 이것을 적분방정식의 각 항에 쓰면 첫 문장이 나온다. 처음 값이 같으면 (2)에 의해 두 해는 같다. 평행이동과 주기는 $P$가 단위행렬인 경우이다.

(ii) 적분방정식의 양쪽에 $-1$을 곱하면 $-u$에 대한 식이 된다. $-f_i(u) = f_i(-u)$이기 때문이다.
:::

## 예시와 반례

:::example[반응항이 일차식일 때는 해를 식으로 쓸 수 있다]
$m = 1$, $d_1 = 1$이고 $f(s) = as$라 하자. $u(x, t) = e^{at}(\mathsf{H}_tu_0)(x)$가 적분방정식의 해입니다. 확인해 봅시다. 반군의 식에 의해
$$
\begin{aligned}
&\mathsf{H}_{t - s}\bigl(a\,e^{as}\,\mathsf{H}_su_0\bigr) \\
&\quad = a\,e^{as}\,\mathsf{H}_tu_0
\end{aligned}
$$
이고, $s$로 $0$부터 $t$까지 적분하면 $(e^{at} - 1)\mathsf{H}_tu_0$입니다. 여기에 $\mathsf{H}_tu_0$을 더하면 $e^{at}\mathsf{H}_tu_0$입니다. (2)에 의해 해는 이것뿐입니다.
:::

:::example[정리가 보장하는 시간과 실제의 시간]
$f(s) = s^2$이고 $u_0$이 상수함수 $1$이라 하자. $M = 1$이면 $|s| \le 2$에서 $A = 4$이고 $\mathcal{L} = 4$로 잡을 수 있으므로
$$
T(1) = \min\Bigl\{\frac{1}{5},\ \frac{1}{10}\Bigr\} = \frac{1}{10}
$$
입니다. 실제로는 $u(x, t) = \frac{1}{1 - t}$이 $1$보다 작은 모든 $T$의 $[0, T]$에서 적분방정식의 해입니다. 상수함수는 퍼져도 그대로이므로 식은 $y(t) = 1 + \int_0^t y^2$이 되고, 이것은 $y' = y^2$, $y(0) = 1$과 같은 말입니다. 보장된 시간은 실제의 10분의 1입니다. 다만 $u(\cdot, 0.1)$에서 다시 시작하면 (4)에 의해 더 이어 갈 수 있습니다.
:::

:::counterexample[반응항이 연속이기만 하면 해가 둘일 수 있다]
$f(s) = \sqrt{|s|}$는 연속이지만 $0$의 둘레에서 립시츠가 아닙니다. 처음 값이 $0$일 때 $u = 0$과 $u(x, t) = \frac{t^2}{4}$은 둘 다 적분방정식의 해입니다. 뒤의 것은 $\int_0^t \sqrt{s^2/4}\,ds = \frac{t^2}{4}$에서 나옵니다. (2)가 깨집니다.
:::

:::counterexample[처음 값이 뛰면 이 뜻의 해는 아니다]
$n = 1$이고 $u_0(x)$가 $x > 0$에서 $1$, $x \le 0$에서 $0$이라 하자. $f = 0$으로 두어도 $(\mathsf{H}_tu_0)(0) = \frac{1}{2}$이 모든 $t > 0$에서 성립하므로($\mathsf{K}^1_{4\pi t}$는 짝함수이고 적분이 $1$입니다), $t = 0$까지 연속인 함수는 나오지 않습니다. 이 항목의 해는 처음 값이 연속일 때만 정했습니다.
:::

## 확인 질문

:::check[$u_0$이 상수함수이면 해는 어떤 꼴입니까?]
모든 $b \in \mathbb{R}^n$에서 $u_0(x + b) = u_0(x)$이므로 (5)의 (i)에 의해 $u(x + b, t) = u(x, t)$입니다. 곧 해는 $x$에 따르지 않고 $t$만의 함수 $y(t)$입니다. 적분방정식은 $y(t) = u_0 + \int_0^t f(y(s))\,ds$가 되고, 이것은 상미분방정식 $y' = f(y)$의 초깃값 문제입니다. 확산계수 $d_i$는 나타나지 않습니다.
:::

:::check[두 처음 값의 차가 모든 점에서 작으면 해의 차도 작습니다. 처음 값의 차가 어느 유계인 곳에서만 작다는 것만 알면 (3)에서 무엇을 말할 수 있습니까?]
(3)의 오른쪽은 $\mathbb{R}^n$ 전체에서의 상한이므로 직접 말할 수 있는 것이 없습니다. $f = 0$일 때도 먼 곳의 처음 값은 열핵의 꼬리만큼 모든 점에 영향을 줍니다. 그 영향이 작다는 것을 쓰려면 꼬리의 크기를 따로 어림해야 합니다.
:::
