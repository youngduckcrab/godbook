---
title: 바깥 원뿔 조건
title_en: The Exterior Cone Condition
aliases: [바깥 원뿔이 닿는 경계점, 립시츠 그래프 경계의 정칙성, 다각형의 꼭짓점과 정칙성, exterior cone condition, regularity of Lipschitz boundary points, Zaremba cone condition]
kind: theorem
field: partial-differential-equations
msc: ["31B20", "31B25", "35J25"]
level: grad
summary: "경계점을 꼭짓점으로 하는 짧은 원뿔을 영역의 바깥에 놓을 수 있으면 그 점은 정칙이다. 꼭짓점에서의 거리의 작은 거듭제곱에 각의 지수함수를 곱해 장벽을 바로 적는다. 여집합이 두께 있는 볼록집합들의 합집합인 영역과 경계가 립시츠 함수의 그래프인 영역에서는 모든 경계점이 정칙이라는 결론을 얻고, 평면 쐐기에서 해가 꼭짓점으로 가는 정확한 빠르기와 견준다."
requires: [open-set-in-metric-space, regular-boundary-point, subharmonic-function, standard-inner-product, vector-fields-and-forms, convex-set, fundamental-solution-of-the-laplacian, principal-logarithm, harmonic-functions-and-holomorphic-functions]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Perron's Method 절, laplace.tex:4107–4125"
    checked: original
    note: "출처는 경계가 C² 이 아니어도 장벽이 있는 예로 순볼록한 집합을 들고, 경계점을 지나는 초평면으로 일차함수의 장벽을 만든다. 이 항목의 장벽은 거리의 거듭제곱에 각의 지수함수를 곱한 것이고 볼록을 가정하지 않는다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "2.6절의 경계까지의 정칙성에 관한 설명, p.69; 4장의 Remark 4.19, p.114"
    checked: original
    note: "p.69 는 립시츠 영역에서 해가 영역의 립시츠 상수에 따르는 작은 지수로 경계까지 횔더 연속이라고 증명 없이 적는다. Remark 4.19 는 완전 비선형 방정식의 비교함수가 유계 립시츠 영역에도 있다고 증명 없이 적는다. 이 항목은 라플라시안에 대하여 경계점마다 장벽을 만들고, 고른 횔더 어림은 진술하지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이고 $O$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]], $p \in \partial O$이다. 정칙인 경계점과 장벽은 [[regular-boundary-point|장벽과 정칙인 경계점]], 초조화는 [[subharmonic-function|버금조화함수]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**바깥 원뿔 조건.** 단위벡터 $e \in \mathbb{R}^n$, 각 $\alpha \in (0, \frac{\pi}{2}]$, 높이 $h > 0$이 있어
$$
\begin{aligned}
V = \{p + y : \ &0 < \lVert y \rVert < h, \\
&\langle y, e \rangle > \lVert y \rVert\cos\alpha\}
\end{aligned}
$$
가 $O$와 만나지 않을 때, $O$가 $p$에서 **바깥 원뿔 조건**(exterior cone condition)을 만족한다고 한다. $\alpha$는 축에서 옆면까지의 각이다.

1. (거듭제곱과 각의 함수) $\lambda$가 실수이고 $\varphi : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $x \ne p$에서 $\rho = \lVert x - p \rVert$, $s = -\langle x - p, e \rangle/\rho$로 쓰면
   $$
   \begin{aligned}
   &\operatorname{lap}\bigl(\rho^\lambda\varphi(s)\bigr) \\
   &\ = \rho^{\lambda - 2}\bigl(\lambda(\lambda + n - 2)\varphi(s) \\
   &\quad + (1 - s^2)\varphi''(s) \\
   &\quad - (n - 1)s\varphi'(s)\bigr)
   \end{aligned}
   $$
   이다.
2. (**원뿔의 장벽**) $O$가 $p$에서 $e$, $\alpha$, $h$로 바깥 원뿔 조건을 만족한다고 하자.
   $$
   \begin{gathered}
   k = \frac{n}{\sin^2\alpha}, \\
   \lambda = \frac{ke^{-k}}{(n - 1)(e^k + 1)}, \\
   w(x) = \rho^\lambda\bigl(e^k + 1 - e^{-ks}\bigr)
   \end{gathered}
   $$
   로 두면 $0 < \lambda \le 1$이고, $w$는 $O \cap B(p, h)$에서 $p$에서의 $O$의 장벽이며 $\rho^\lambda \le w(x) \le (e^k + 1)\rho^\lambda$이다. 따라서 바깥 원뿔 조건을 만족하는 경계점은 정칙이다.
3. (**쓰는 꼴**)
   - (i) $T \subseteq \mathbb{R}^n$이 내부가 공집합이 아닌 [[convex-set|볼록집합]]이고 $p \in T$, $T \cap O = \emptyset$이면 $O$는 $p$에서 바깥 원뿔 조건을 만족한다.
   - (ii) $\mathbb{R}^n - O$가 내부가 공집합이 아닌 볼록집합들의 합집합이면 $O$의 모든 경계점은 정칙이다. 여집합이 내부가 공집합이 아닌 닫힌 볼록다각형들과 닫힌 반평면들의 합집합인 평면의 영역이 그 예이다.
   - (iii) $r > 0$, 직교행렬 $Q$, 실수 $L \ge 0$과 함수 $\gamma : \mathbb{R}^{n-1} \to \mathbb{R}$가 있어 $|\gamma(z) - \gamma(z')| \le L\lVert z - z' \rVert$이고, $Qx = (z, t)$($z \in \mathbb{R}^{n-1}$, $t \in \mathbb{R}$)로 쓸 때
     $$
     \begin{aligned}
     &O \cap B(p, r) \\
     &\ = \{x \in B(p, r) : t > \gamma(z)\}
     \end{aligned}
     $$
     이면 $p$는 정칙이다. $\cos\alpha = L/\sqrt{1 + L^2}$, $h = r$인 바깥 원뿔이 있다.
4. (**평면의 쐐기에서의 빠르기**) $n = 2$이고 $0 < \beta < 2\pi$라 하자. 극좌표로 쓴 점 $\rho(\cos\theta, \sin\theta)$ 가운데 $0 < \rho < 1$, $|\theta| < \frac{\beta}{2}$인 것 전체를 $S_\beta$라 한다. 함수
   $$
   u(x) = \rho^{\pi/\beta}\cos\frac{\pi\theta}{\beta}
   $$
   는 $S_\beta$에서 조화이고 폐포에서 연속이며 두 변에서 $0$이다. $\overline{S_\beta}$에서 $|u(x)| \le \lVert x \rVert^{\pi/\beta}$이고, 실수 $A$, $\mu$가 있어 $S_\beta$에서 $|u(x)| \le A\lVert x \rVert^\mu$이면 $\mu \le \frac{\pi}{\beta}$이다. $\pi \le \beta < 2\pi$이면 꼭짓점 $0$은 $\alpha = \pi - \frac{\beta}{2}$로 바깥 원뿔 조건을 만족하고, 그때 (2)의 $\lambda$는 $\frac{\pi}{\beta}$ 이하이다.
:::

:::english
Let $n \ge 2$, $O \subseteq \mathbb{R}^n$ open and $p \in \partial O$.

**Exterior cone condition.** $O$ satisfies it at $p$ if there are a unit vector $e$, an angle $\alpha \in (0, \frac{\pi}{2}]$ and $h > 0$ such that $V = \{p + y : 0 < \lVert y \rVert < h,\ \langle y, e \rangle > \lVert y \rVert\cos\alpha\}$ does not meet $O$.

1. Let $\lambda$ be real and $\varphi$ twice continuously differentiable on $\mathbb{R}$. With $\rho = \lVert x - p \rVert$ and $s = -\langle x - p, e \rangle/\rho$, for $x \ne p$,
   $$
   \begin{aligned}
   &\operatorname{lap}\bigl(\rho^\lambda\varphi(s)\bigr) \\
   &\ = \rho^{\lambda - 2}\bigl(\lambda(\lambda + n - 2)\varphi(s) \\
   &\quad + (1 - s^2)\varphi''(s) \\
   &\quad - (n - 1)s\varphi'(s)\bigr).
   \end{aligned}
   $$
2. (Barrier for a cone) Under the exterior cone condition put $k = n/\sin^2\alpha$, $\lambda = ke^{-k}/((n - 1)(e^k + 1))$ and $w(x) = \rho^\lambda(e^k + 1 - e^{-ks})$. Then $0 < \lambda \le 1$, $w$ is a barrier at $p$ on $O \cap B(p, h)$, and $\rho^\lambda \le w \le (e^k + 1)\rho^\lambda$. Hence $p$ is regular.
3. (Ready-to-use forms)
   - (i) If $T$ is convex with nonempty interior, $p \in T$ and $T \cap O = \emptyset$, then $O$ satisfies the exterior cone condition at $p$.
   - (ii) If $\mathbb{R}^n - O$ is a union of convex sets with nonempty interior, every boundary point of $O$ is regular. Plane domains whose complement is a union of closed convex polygons with nonempty interior and closed half-planes are examples.
   - (iii) Suppose there are $r > 0$, an orthogonal matrix $Q$ and $\gamma : \mathbb{R}^{n-1} \to \mathbb{R}$ with Lipschitz constant $L$ such that, writing $Qx = (z, t)$, $O \cap B(p, r) = \{x \in B(p, r) : t > \gamma(z)\}$. Then $p$ is regular, with an exterior cone given by $\cos\alpha = L/\sqrt{1 + L^2}$, $h = r$.
4. (Rate in a plane wedge) Let $n = 2$, $0 < \beta < 2\pi$, and let $S_\beta$ be the set of points with polar coordinates $0 < \rho < 1$, $|\theta| < \frac{\beta}{2}$. The function $u = \rho^{\pi/\beta}\cos(\pi\theta/\beta)$ is harmonic in $S_\beta$, continuous on the closure and zero on both sides. It satisfies $|u(x)| \le \lVert x \rVert^{\pi/\beta}$, and if $|u(x)| \le A\lVert x \rVert^\mu$ in $S_\beta$ then $\mu \le \frac{\pi}{\beta}$. If $\pi \le \beta < 2\pi$, the vertex satisfies the exterior cone condition with $\alpha = \pi - \frac{\beta}{2}$, and then the $\lambda$ of (2) is at most $\frac{\pi}{\beta}$.
:::

## 직관

ㄱ자 모양의 방에서 오목한 모서리에는 바깥에서 공을 댈 수 없습니다. 그러나 벽이 쐐기 모양으로 남아 있어서 뾰족한 원뿔 하나는 끼워 넣을 수 있습니다. 원뿔이 아무리 가늘어도 장벽을 세우는 데는 충분하다는 것이 이 정리의 내용입니다.

장벽을 어디서 찾을까요? 원뿔은 꼭짓점을 중심으로 늘려도 모양이 같으므로 거리의 거듭제곱에 각의 함수를 곱한 꼴 $\rho^\lambda\psi$를 시험해 봅니다. 라플라시안은 두 부분으로 갈립니다. 거듭제곱에서 오는 부분은 $\lambda$가 작으면 얼마든지 작고, 각의 함수에서 오는 부분은 $\lambda$와 상관이 없습니다. 그러니 각의 방향으로 라플라시안이 어떤 음수 아래에 머무르는 양수 함수 $\psi$만 있으면 됩니다. 바깥에 원뿔이 있으면 $s$가 $-1$에 가까운 방향이 빠지므로 그런 $\psi$를 지수함수로 적을 수 있습니다.

이 계산은 원뿔이 가늘수록 작은 $\lambda$를 줍니다. 해가 경계값으로 가는 빠르기가 느려지는 것은 계산의 탓만은 아닙니다. 쐐기가 크게 벌어지면 진짜 해도 $\rho^{\pi/\beta}$으로 느리게 갑니다. 다만 (2)의 $\lambda$는 정칙이라는 결론을 얻으려고 넉넉하게 잡은 수라서 진짜 지수보다 훨씬 작습니다.

:::figure{name="exterior-cone-condition" alt="벌어진 각이 270도인 부채꼴에 해의 등위선이 그려져 있고, 바깥에 축에서 옆면까지의 각이 45도인 원뿔이 들어 있다. 아래의 그래프에서 해는 꼭짓점 가까이에서 가파르게 올라간다."}
(4)의 쐐기 $S_\beta$와 $u = \rho^{\pi/\beta}\cos\frac{\pi\theta}{\beta}$입니다. 등위선은 $u$가 $0.1$, $0.3$, $0.5$, $0.7$, $0.9$인 곳이고, 아래는 쐐기의 한가운데 $\theta = 0$에서의 값과 접선입니다. $\beta$가 $180^\circ$를 넘으면 등위선이 꼭짓점으로 몰리고 기울기가 한없이 커지지만, 바깥 원뿔(주황)이 있는 한 $u$는 $0$으로 갑니다. $\beta$를 키울수록 그 빠르기가 느려집니다.
:::

## 증명

:::idea
(1)은 $s$의 기울기와 라플라시안을 직접 계산하는 것입니다. (2)는 $\varphi(s) = e^{-ks}$로 두면 각에서 오는 항이 원뿔 밖에서 $ke^{-k}$ 이상이라는 것을 쓰고, 큰 상수에서 $\varphi$를 뺀 양수 함수를 각의 함수로 삼습니다. (3)은 모양마다 원뿔을 찾는 일이고, (4)의 마지막은 $u$와 장벽을 견주는 것입니다.
:::

:::hint
$\operatorname{grad} s$는 $x - p$와 직교합니다. 그러면 $\rho^\lambda$와 $\varphi(s)$의 곱의 라플라시안에서 섞인 항은 어떻게 되나요?
:::

:::hint
$\varphi = e^{-ks}$이면 $(1 - s^2)\varphi'' - (n - 1)s\varphi' = ke^{-ks}\bigl((1 - s^2)k + (n - 1)s\bigr)$입니다. $-\cos\alpha \le s \le 0$에서 괄호 안은 얼마 이상인가요?
:::

:::hint
(3)의 (i)에서는 $T$의 안에 공 $B(q, \eta)$를 하나 잡고, $p$에서 그 공을 바라보는 방향들을 생각하세요.
:::

:::proof
**(1).** $p = 0$이라 해도 된다. $\xi = \langle x, e \rangle$라 하면 $s = -\xi/\rho$이고
$$
\operatorname{grad} s = -\frac{e}{\rho} + \frac{\xi x}{\rho^3} = -\frac{1}{\rho}\Bigl(e + \frac{s\,x}{\rho}\Bigr)
$$
이다. $\langle x, e \rangle = -s\rho$이므로
$$
\begin{gathered}
\langle \operatorname{grad} s, x \rangle = -\frac{1}{\rho}(-s\rho + s\rho) = 0, \\
\lVert \operatorname{grad} s \rVert^2 = \frac{1 - 2s^2 + s^2}{\rho^2} = \frac{1 - s^2}{\rho^2}
\end{gathered}
$$
이다. $\xi$는 조화이고 $\operatorname{grad}\rho^{-1} = -\rho^{-3}x$이며, [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (1)의 (i)에 의해 $\operatorname{lap}\rho^\lambda = \lambda(\lambda + n - 2)\rho^{\lambda - 2}$이므로 $\operatorname{lap}\rho^{-1} = -(n - 3)\rho^{-3}$이다. 따라서
$$
\begin{aligned}
\operatorname{lap} s &= -2\langle e, \operatorname{grad}\rho^{-1} \rangle - \xi\operatorname{lap}\rho^{-1} \\
&= \frac{2\xi + (n - 3)\xi}{\rho^3} \\
&= -\frac{(n - 1)s}{\rho^2}
\end{aligned}
$$
이다. $\operatorname{grad}\rho^\lambda$은 $x$의 배수이므로 $\operatorname{grad}\varphi(s) = \varphi'(s)\operatorname{grad} s$와 직교한다. 그래서
$$
\begin{aligned}
&\operatorname{lap}\bigl(\rho^\lambda\varphi(s)\bigr) \\
&\ = \varphi(s)\operatorname{lap}\rho^\lambda \\
&\quad + \rho^\lambda\varphi''(s)\lVert \operatorname{grad} s \rVert^2 \\
&\quad + \rho^\lambda\varphi'(s)\operatorname{lap} s
\end{aligned}
$$
이고, 위의 값을 넣으면 (1)이다.

**(2).** $x \in O \cap B(p, h)$라 하자. $x \notin V$이므로 $\langle x - p, e \rangle \le \rho\cos\alpha$, 곧 $-\cos\alpha \le s \le 1$이다. $\varphi(s) = e^{-ks}$로 두면
$$
\begin{aligned}
&(1 - s^2)\varphi'' - (n - 1)s\varphi' \\
&\ = ke^{-ks}\bigl((1 - s^2)k + (n - 1)s\bigr)
\end{aligned}
$$
이다. $s \le 0$이면 $1 - s^2 \ge \sin^2\alpha$이므로 괄호는 $n - (n - 1)|s| \ge 1$ 이상이다. $0 \le s \le 1$이면 $k \ge n$이므로 괄호는 $n(1 - s^2) + (n - 1)s$ 이상이고, 이것은 $s$에 대하여 오목하며 $s = 0$, $1$에서 $n$, $n - 1$이므로 $1$ 이상이다. 따라서 이 식은 $ke^{-k}$ 이상이다.

$\psi = e^k + 1 - \varphi$로 두자. $0 < \varphi(s) \le e^k$이므로 $1 \le \psi(s) \le e^k + 1$이다. $ke^{-k} < 1$이고 $(n - 1)(e^k + 1) > 1$이므로 $0 < \lambda \le 1$이고, $\lambda + n - 2 \le n - 1$이다. (1)에 의해
$$
\begin{aligned}
&\operatorname{lap} w \\
&\ \le \rho^{\lambda - 2}\bigl(\lambda(n - 1)(e^k + 1) - ke^{-k}\bigr) \\
&\ = 0
\end{aligned}
$$
이므로 [[subharmonic-function|버금조화함수]]의 (5)에 의해 $w = \rho^\lambda\psi(s)$는 초조화이다. $\rho^\lambda \le w \le (e^k + 1)\rho^\lambda$이므로 $x \to p$일 때 $w(x) \to 0$이고, $\delta \le \rho < h$이면 $w \ge \delta^\lambda$이다. 곧 $w$는 장벽이다. 장벽과 정칙인 경계점의 (1)에 의해 $p$는 정칙이다.

**(3).** (i) $B(q, \eta) \subseteq T$인 $q$와 $\eta > 0$을 잡고 $d = \lVert q - p \rVert$라 하자. $B(q, \eta)$는 $O$와 만나지 않고 $p$는 $O$의 경계점이므로 $d \ge \eta$이다. $e = (q - p)/d$, $\sin\alpha = \frac{\eta}{2d}$인 $\alpha \in (0, \frac{\pi}{6}]$, $h = d\cos\alpha$로 둔다. 단위벡터 $f$가 $e$와 이루는 각을 $\tau < \alpha$라 하면, 점 $p + (d\cos\tau)f$는 $q$에서 거리가 $d\sin\tau < \eta$이므로 $T$에 든다. $T$는 볼록이고 $p \in T$이므로 $0 \le t \le d\cos\tau$인 모든 $t$에서 $p + tf \in T$이다. $h < d\cos\tau$이므로 원뿔 $V$는 $T$에 포함되고 $O$와 만나지 않는다.

(ii) $p \in \partial O$이면 $p \notin O$이므로 $p$는 그 볼록집합 가운데 하나에 든다. (i)과 (2)를 쓴다.

(iii) $Q$는 길이와 내적을 지키므로 $Q$가 단위행렬이라 해도 된다. $p = (z_0, t_0)$이고 $p \notin O$이므로 $t_0 \le \gamma(z_0)$이다. $e = (0, -1)$이라 하고 $y = (z, t)$가 $0 < \lVert y \rVert < r$, $\langle y, e \rangle > \lVert y \rVert\cos\alpha$라 하자. $-t > \lVert y \rVert\cos\alpha$에서 $t^2 > (\lVert z \rVert^2 + t^2)\frac{L^2}{1 + L^2}$이고, 정리하면 $-t > L\lVert z \rVert$이다. 그러면
$$
\begin{aligned}
t_0 + t &< \gamma(z_0) - L\lVert z \rVert \\
&\le \gamma(z_0 + z)
\end{aligned}
$$
이므로 $p + y \notin O$이다.

**(4).** $0 < \frac{\beta}{2} < \pi$이므로 $\overline{S_\beta} - \{0\}$의 점은 [[principal-logarithm|주 로그]]가 정의되는 곳에 있고
$$
u(x) = \operatorname{Re}\exp\Bigl(\frac{\pi}{\beta}\operatorname{Log} x\Bigr)
$$
이다. 정칙함수의 실수부이므로 [[harmonic-functions-and-holomorphic-functions|조화함수와 정칙함수]]의 (2)에 의해 $S_\beta$에서 조화이고, $0$이 아닌 폐포의 점에서 연속이다. $|u(x)| \le \rho^{\pi/\beta}$이므로 $u(0) = 0$으로 두면 $0$에서도 연속이다. 두 변에서는 $\cos(\pm\frac{\pi}{2}) = 0$이다. $|u(x)| \le A\lVert x \rVert^\mu$이면 $\theta = 0$인 점에서 $\rho^{\pi/\beta - \mu} \le A$가 모든 $\rho \in (0, 1)$에서 성립하므로 $\frac{\pi}{\beta} \ge \mu$이다.

$\pi \le \beta < 2\pi$이고 $e = (-1, 0)$, $\alpha = \pi - \frac{\beta}{2} \in (0, \frac{\pi}{2}]$라 하자. $e$와 이루는 각이 $\alpha$보다 작은 점은 $|\theta| > \frac{\beta}{2}$이므로 $S_\beta$에 들지 않는다. $h = 1$로 (2)의 $w$를 잡자. $w$는 $\overline{S_\beta} - \{0\}$을 포함하는 열린집합에서 연속이고 $0$에서 $0$이므로 $\overline{S_\beta}$에서 연속이며, 두 변에서 $w \ge 0 = u$이고 $\rho = 1$인 호에서 $w \ge 1 \ge u$이다. 버금조화함수의 (1)의 (iii)에 의해 $S_\beta$에서 $0 \le u \le w \le (e^k + 1)\lVert x \rVert^\lambda$이고, 앞 문단에 의해 $\lambda \le \frac{\pi}{\beta}$이다.
:::

## 예시와 반례

:::example[ㄱ자 영역]
$\Omega = (-1, 1)^2 - \{x : x_1 \ge 0,\ x_2 \le 0\}$의 여집합은 닫힌 반평면 넷 $\{\pm x_j \ge 1\}$과 닫힌 사분면 $\{x_1 \ge 0, x_2 \le 0\}$의 합집합입니다. 다섯 집합이 모두 내부가 공집합이 아닌 볼록집합이므로 (3)의 (ii)에 의해 모든 경계점이 정칙입니다. 그래서 연속인 경계값마다 디리클레 문제의 고전적 해가 있습니다.

꼭짓점 $0$에서는 $\beta = \frac{3\pi}{2}$이므로 (4)의 지수는 $\frac{2}{3}$입니다. 두 변에서 $0$인 해가 꼭짓점 근처에서 $\rho^{2/3}$처럼 갈 수 있고, 그 기울기는 $\rho^{-1/3}$처럼 커집니다. (4)의 $u$가 그런 함수이고, 꼭짓점까지 연속이지만 기울기는 꼭짓점 근처에서 유계가 아닙니다.
:::

:::example[계산한 지수의 크기]
(2)의 $\lambda$는 아주 작습니다. $n = 2$, $\alpha = \frac{\pi}{2}$이면 $k = 2$이고 $\lambda \approx 0.0323$인데, $\beta = \pi$인 (4)의 지수는 $1$입니다. $\alpha = \frac{\pi}{4}$이면 $k = 4$, $\lambda \approx 0.00132$이고 (4)의 지수는 $\frac{2}{3}$입니다. $n = 3$, $\alpha = \frac{\pi}{2}$이면 $\lambda \approx 0.00354$입니다. 장벽이 있다는 것만 필요할 때는 이 크기가 문제되지 않습니다. 빠르기를 알아야 하면 모양에 맞는 조화함수를 따로 찾아야 합니다.
:::

:::counterexample[틈의 끝에는 원뿔이 없지만 정칙이다]
평면에서 $\Omega = B(0, \frac{1}{2}) - \{(t, 0) : t \le 0\}$을 봅시다. 바깥이 선분뿐이라 $0$에서 바깥 원뿔 조건이 성립하지 않습니다. 그래도 $0$은 정칙입니다. 점을 복소수로 보고
$$
\begin{aligned}
w(x) &= \operatorname{Re}\frac{-1}{\operatorname{Log} x} \\
&= \frac{\ln(1/\rho)}{(\ln\rho)^2 + \theta^2}
\end{aligned}
$$
로 둡시다($|\theta| < \pi$). $\Omega$에서 $\operatorname{Log} x \ne 0$이므로 조화이고, $x \to 0$일 때 $0$으로 갑니다. $\delta \le \rho < \frac{1}{2}$이면 $w(x) \ge \ln 2/((\ln\delta)^2 + \pi^2) > 0$이므로 장벽입니다.

틈의 다른 점 $q = (-t, 0)$에서도 정칙입니다. $q$의 둘레에서 $\Omega$는 $0$에서 틈이 시작하는 영역을 $q$로 옮긴 것보다 작으므로, 옮긴 장벽 $w(x - q)$를 제한하면 됩니다. 바깥 원뿔 조건은 충분조건이고 필요조건은 아닙니다.
:::

## 확인 질문

:::check[정육면체 $(0, 1)^3$ 에서 작은 닫힌 정육면체를 안쪽에서 들어낸 영역의 경계점은 모두 정칙일까요?]
정칙입니다. 여집합은 닫힌 반공간 여섯과 닫힌 정육면체의 합집합이고 모두 내부가 공집합이 아닌 볼록집합이므로 (3)의 (ii)를 씁니다. 들어낸 정육면체의 꼭짓점과 모서리에는 바깥 공이 닿지 않지만 원뿔은 들어갑니다.
:::

:::check[삼차원에서 평평한 닫힌 원판을 뺀 영역에 (3)의 (ii)를 쓸 수 있을까요?]
쓸 수 없습니다. 원판은 볼록집합이지만 $\mathbb{R}^3$에서 내부가 공집합입니다. 원판의 점에는 두께가 있는 원뿔이 들어갈 자리가 없습니다. 이것만으로 정칙이 아니라고 말할 수도 없습니다. 바깥 원뿔 조건은 충분조건이기 때문입니다.
:::
