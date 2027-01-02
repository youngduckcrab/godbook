---
title: 비선형 슈뢰딩거 방정식의 짧은 시각의 해
title_en: Local Existence for the Nonlinear Schrödinger Equation
aliases: [비선형 슈뢰딩거 방정식, 비선형 슈뢰딩거 방정식의 국소 존재, 비선형 슈뢰딩거 방정식의 최대 해, nonlinear Schrödinger equation, NLS, Gross–Pitaevskii equation, local well-posedness]
kind: theorem
field: partial-differential-equations
msc: ["35Q55", "35A01", "35B65"]
level: grad
summary: 크기의 거듭제곱이 퍼텐셜의 자리에 들어간 슈뢰딩거 방정식은 처음값이 충분히 매끄러우면 짧은 시각 동안 하나뿐인 해를 갖는다. 해가 끝나는 까닭은 노름이 발산하는 것뿐이고, 처음값에 연속으로 의존하며, 매끄러움은 해가 있는 동안 사라지지 않는다.
requires: [sobolev-spaces-on-rn-by-fourier, free-schrodinger-equation, unitary-groups-and-their-generators, schrodinger-equation-and-probability-current, fourier-transform-on-l2-of-rn, multiplication-by-unbounded-functions-in-l2, convolution-on-rn, fourier-inversion-on-rn, rapidly-decreasing-functions-on-rn, integral-of-a-banach-valued-function, banach-fixed-point-theorem, space-of-continuous-maps, gronwall-inequality, interval, hyperbolic-cosine-and-sine]
proof: full
sources:
  - ref: besse-et-al-energy-preserving-nls
    loc: "1절, 식 (1), p.1; 가정 2, p.6"
    checked: original
    note: "출처의 식 (1)은 퍼텐셜, 비국소항, 회전항이 더 있는 방정식이고, 그것들을 0 으로 두고 β 를 κ 로 쓰면 이 항목의 방정식이다. 라플라스 작용소 앞의 1/2 과 거듭제곱 2σ 가 같다. 가정 2 는 처음값이 Hˢ⁺⁴ (s > d/2)에 드는 세제곱 방정식의 최대 해와 그 존재 시각을 두고 쓴다. (1)–(6)의 증명은 이 사이트에서 썼다."
  - ref: holmer-roudenko-blow-up-cubic-nls
    loc: "1절, p.1–2; 2절, p.8"
    checked: original
    note: "출처의 방정식은 1/2 이 없고 모이는 쪽의 부호이다. H¹ 에서 짧은 시각의 해가 있다는 것과 최대 존재 시각이 유한하면 미분의 L² 노름이 발산한다는 것을 인용하고, 크기를 바꾸는 대칭과 그것으로 얻는 폭발 속도의 아래 한계 (1.2)(p.2)를 적는다. 이 항목의 해는 s > n/2 인 Hˢ 의 것이고 (1)–(6)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$과 $\sigma$는 자연수, $\kappa$는 실수, $s > \frac n2$이다. $\mathbf{H}^s = \mathbf{H}^s(\mathbb{R}^n; \mathbb{C})$, $\lVert \cdot \rVert_s$, $A(u)$는 [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]의 것이고, $u \in \mathbf{H}^s$의 함수를 $f_u$로 쓴다. $U_0$은 [[free-schrodinger-equation|자유 슈뢰딩거 군]]이다. 방정식
$$
i\partial_tu = -\frac12\operatorname{lap} u + \kappa|u|^{2\sigma}u
$$
를 **비선형 슈뢰딩거 방정식**(nonlinear Schrödinger equation)이라 한다.

**해.** $u \in \mathbf{H}^s$에 대하여 $\mathsf{N}(u) = \kappa J(|f_u|^{2\sigma}f_u)$로 둔다. 이것은 $\mathbf{H}^s$의 원소이다. $I$가 $0$을 원소로 갖고 점을 둘 이상 갖는 [[interval|구간]]일 때, 연속함수 $u : I \to \mathbf{H}^s$가 모든 $t \in I$에서
$$
\begin{aligned}
u(t) &= U_0(t)u(0) \\
&\quad - i\int_0^tU_0(t - \tau)\mathsf{N}(u(\tau))\,d\tau
\end{aligned}
$$
를 만족하면 $u$를 $I$에서의 **$\mathbf{H}^s$-해**라 하고 $u(0)$을 그 **처음값**이라 한다. 적분은 $\mathbf{H}^s$의 값을 갖는 연속함수의 것이다.

다음이 성립한다.

1. (**최대 해**) $u_0 \in \mathbf{H}^s$이면 $T_- \in [-\infty, 0)$과 $T_+ \in (0, \infty]$, 그리고 열린구간 $(T_-, T_+)$에서의 $\mathbf{H}^s$-해 $u$가 있어 $u(0) = u_0$이고, 처음값이 $u_0$인 모든 $\mathbf{H}^s$-해는 $(T_-, T_+)$에 포함되는 구간에서 정해진 것이며 거기서 $u$와 같다. 이 $u$를 처음값이 $u_0$인 **최대 해**라 한다. $\kappa = 0$이거나 $u_0 = 0$이면 $T_\pm = \pm\infty$이다. 그 밖에는 $n$, $s$, $\sigma$로만 정해지는 수 $c > 0$으로
   $$
   T_+,\ |T_-| > \frac{c}{|\kappa|\,\lVert u_0 \rVert_s^{2\sigma}}
   $$
   이다.
2. (**폭발의 양자택일**) $u$가 최대 해이고 $T_+ < \infty$이면 $0 \le t < T_+$에서
   $$
   \lVert u(t) \rVert_s > \Bigl(\frac{c}{|\kappa|(T_+ - t)}\Bigr)^{1/(2\sigma)}
   $$
   이고, $t \to T_+$일 때 $\lVert u(t) \rVert_s \to \infty$와 $\int_0^tA(u(\tau))^{2\sigma}d\tau \to \infty$가 성립한다. 이때 해가 유한한 시각에 **폭발한다**고 한다. 더 자세히, $n$, $s$, $\sigma$로만 정해지는 수 $C$가 있어 모든 $\mathbf{H}^s$-해에서
   $$
   \begin{aligned}
   &\lVert u(t) \rVert_s \le \lVert u(0) \rVert_s \\
   &\quad \cdot \exp\Bigl(C|\kappa|\Bigl|\int_0^tA(u(\tau))^{2\sigma}d\tau\Bigr|\Bigr)
   \end{aligned}
   $$
   이다. $T_- > -\infty$인 경우에도 $t \to T_-$로 같은 것이 성립한다.
3. (**처음값에 대한 연속성**) $a \le 0 \le b$, $a < b$이고 $[a, b] \subseteq (T_-, T_+)$라 하자. 실수 $\eta > 0$과 $C'$이 있어, $v_0 \in \mathbf{H}^s$가 $\lVert v_0 - u_0 \rVert_s \le \eta$를 만족하면 처음값이 $v_0$인 최대 해 $v$는 $[a, b]$에서 정해지고 모든 $t \in [a, b]$에서
   $$
   \lVert v(t) - u(t) \rVert_s \le C'\lVert v_0 - u_0 \rVert_s
   $$
   이다.
4. (**매끄러움의 보존**) $r > s$이고 $u_0 \in \mathbf{H}^r$이면, 처음값이 $u_0$인 최대 $\mathbf{H}^s$-해와 최대 $\mathbf{H}^r$-해는 같다. 곧 $T_-$와 $T_+$는 $s$에 따라 변하지 않는다.
5. (**방정식과의 관계**) $I$가 위와 같다고 하자.
   - (i) 연속함수 $u : I \to \mathbf{H}^s$가 $\mathbf{H}^s$-해인 것은 정확히 모든 $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$에 대하여 $I$에서
     $$
     \begin{aligned}
     &i\frac{d}{dt}\langle u(t), J\varphi \rangle \\
     &\ = -\frac12\langle u(t), J\operatorname{lap}\varphi \rangle \\
     &\quad + \langle \mathsf{N}(u(t)), J\varphi \rangle
     \end{aligned}
     $$
     일 때이다.
   - (ii) $s \ge 2$이면 $\mathbf{H}^s$-해 $u$는 $\mathbf{H}^{s-2}$의 값을 갖는 함수로서 C¹이고 $iu'(t) = -\frac12\operatorname{lap}u(t) + \mathsf{N}(u(t))$이다.
   - (iii) $s > \frac n2 + 2$이고 $u$가 $\mathbf{H}^s$-해이면 $u(x, t) = f_{u(t)}(x)$로 정한 함수와 그 편도함수 $\partial_ju$, $\partial_k\partial_ju$, $\partial_tu$는 $\mathbb{R}^n \times I$에서 연속이고(끝점에서 $\partial_t$는 한쪽 미분계수이다) 방정식이 모든 점에서 성립한다. 곧 $u$는 퍼텐셜이 $\kappa|u|^{2\sigma}$인 [[schrodinger-equation-and-probability-current|슈뢰딩거 방정식]]의 해이다.
6. (**대칭**) $u$가 $I$에서의 $\mathbf{H}^s$-해라 하자. $\tau_a$, $\delta_\lambda$는 [[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 것이다.
   - (i) $t_0 \in I$이면 $u(t_0 + t)$는 $I - t_0$에서, $\overline{u(-t)}$는 $-I$에서, $|c_0| = 1$인 $c_0 \in \mathbb{C}$와 $a \in \mathbb{R}^n$에 대하여 $c_0\tau_au(t)$는 $I$에서 $\mathbf{H}^s$-해이다.
   - (ii) (크기 바꾸기) $\mu > 0$이면 함수가 $\mu^{1/\sigma}f_{u(\mu^2t)}(\mu x)$인 $w(t) = \mu^{1/\sigma}\delta_{1/\mu}u(\mu^2t)$는 $\mu^{-2}I$에서 $\mathbf{H}^s$-해이고
     $$
     \lVert w(t) \rVert = \mu^{1/\sigma - n/2}\lVert u(\mu^2t) \rVert
     $$
     이다.
   - (iii) (갈릴레이 변환) $q \in \mathbb{R}^n$이면 함수가 $e^{i(\langle q, x \rangle - \lVert q \rVert^2t/2)}f_{u(t)}(x - qt)$인 $w(t)$는 $I$에서 $\mathbf{H}^s$-해이다.
   - (iv) $\alpha > 0$이면 $\alpha u$는 $\kappa$를 $\alpha^{-2\sigma}\kappa$로 바꾼 방정식의 $\mathbf{H}^s$-해이다.
:::

:::english
Let $n$, $\sigma$ be natural numbers, $\kappa$ real and $s > \frac n2$. Let $\mathbf{H}^s$, $\lVert \cdot \rVert_s$, $A(u)$ be as in the entry on Sobolev spaces by the Fourier transform, $f_u$ the continuous function of $u \in \mathbf{H}^s$, and $U_0$ the free Schrödinger group. The equation $i\partial_tu = -\frac12\operatorname{lap} u + \kappa|u|^{2\sigma}u$ is the **nonlinear Schrödinger equation**.

**Solutions.** Put $\mathsf{N}(u) = \kappa J(|f_u|^{2\sigma}f_u) \in \mathbf{H}^s$. For an interval $I$ containing $0$ and more than one point, a continuous $u : I \to \mathbf{H}^s$ with $u(t) = U_0(t)u(0) - i\int_0^tU_0(t - \tau)\mathsf{N}(u(\tau))\,d\tau$ for all $t \in I$ is an **$\mathbf{H}^s$-solution** on $I$ with **initial value** $u(0)$. The integral is that of a continuous $\mathbf{H}^s$-valued function.

1. (**Maximal solution**) For $u_0 \in \mathbf{H}^s$ there are $T_- \in [-\infty, 0)$, $T_+ \in (0, \infty]$ and an $\mathbf{H}^s$-solution $u$ on $(T_-, T_+)$ with $u(0) = u_0$ such that every $\mathbf{H}^s$-solution with initial value $u_0$ is defined on an interval contained in $(T_-, T_+)$ and agrees with $u$ there. This $u$ is the **maximal solution**. If $\kappa = 0$ or $u_0 = 0$, then $T_\pm = \pm\infty$. Otherwise $T_+, |T_-| > c/(|\kappa|\lVert u_0 \rVert_s^{2\sigma})$ with $c > 0$ depending only on $n$, $s$, $\sigma$.
2. (**Blow-up alternative**) If $u$ is maximal and $T_+ < \infty$, then $\lVert u(t) \rVert_s > \bigl(c/(|\kappa|(T_+ - t))\bigr)^{1/(2\sigma)}$ for $0 \le t < T_+$, and $\lVert u(t) \rVert_s \to \infty$ and $\int_0^tA(u(\tau))^{2\sigma}d\tau \to \infty$ as $t \to T_+$. The solution is then said to **blow up** in finite time. More precisely, there is $C$ depending only on $n$, $s$, $\sigma$ with $\lVert u(t) \rVert_s \le \lVert u(0) \rVert_s\exp\bigl(C|\kappa|\bigl|\int_0^tA(u(\tau))^{2\sigma}d\tau\bigr|\bigr)$ for every $\mathbf{H}^s$-solution. The same holds as $t \to T_-$ if $T_- > -\infty$.
3. (**Continuous dependence**) Let $a \le 0 \le b$, $a < b$, $[a, b] \subseteq (T_-, T_+)$. There are $\eta > 0$ and $C'$ such that, if $\lVert v_0 - u_0 \rVert_s \le \eta$, the maximal solution $v$ with initial value $v_0$ is defined on $[a, b]$ and $\lVert v(t) - u(t) \rVert_s \le C'\lVert v_0 - u_0 \rVert_s$ there.
4. (**Persistence of regularity**) If $r > s$ and $u_0 \in \mathbf{H}^r$, the maximal $\mathbf{H}^s$-solution and the maximal $\mathbf{H}^r$-solution with initial value $u_0$ coincide; $T_-$ and $T_+$ do not depend on $s$.
5. (**Relation to the equation**) Let $I$ be as above.
   - (i) A continuous $u : I \to \mathbf{H}^s$ is an $\mathbf{H}^s$-solution if and only if $i\frac{d}{dt}\langle u(t), J\varphi \rangle = -\frac12\langle u(t), J\operatorname{lap}\varphi \rangle + \langle \mathsf{N}(u(t)), J\varphi \rangle$ on $I$ for every $\varphi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$.
   - (ii) If $s \ge 2$, an $\mathbf{H}^s$-solution is $C^1$ as an $\mathbf{H}^{s-2}$-valued function and $iu'(t) = -\frac12\operatorname{lap}u(t) + \mathsf{N}(u(t))$.
   - (iii) If $s > \frac n2 + 2$ and $u$ is an $\mathbf{H}^s$-solution, then $u(x, t) = f_{u(t)}(x)$ and its derivatives $\partial_ju$, $\partial_k\partial_ju$, $\partial_tu$ are continuous on $\mathbb{R}^n \times I$ (one-sided $\partial_t$ at end points) and the equation holds at every point; that is, $u$ solves the Schrödinger equation with potential $\kappa|u|^{2\sigma}$.
6. (**Symmetries**) Let $u$ be an $\mathbf{H}^s$-solution on $I$, and let $\tau_a$, $\delta_\lambda$ be as in the entry on the Fourier transform on $\mathbf{L}^2(\mathbb{R}^n)$.
   - (i) For $t_0 \in I$, $u(t_0 + t)$ is an $\mathbf{H}^s$-solution on $I - t_0$; $\overline{u(-t)}$ is one on $-I$; and $c_0\tau_au(t)$ is one on $I$ for $|c_0| = 1$, $a \in \mathbb{R}^n$.
   - (ii) (Scaling) For $\mu > 0$, $w(t) = \mu^{1/\sigma}\delta_{1/\mu}u(\mu^2t)$, with function $\mu^{1/\sigma}f_{u(\mu^2t)}(\mu x)$, is an $\mathbf{H}^s$-solution on $\mu^{-2}I$ and $\lVert w(t) \rVert = \mu^{1/\sigma - n/2}\lVert u(\mu^2t) \rVert$.
   - (iii) (Galilean transformation) For $q \in \mathbb{R}^n$, $w(t)$ with function $e^{i(\langle q, x \rangle - \lVert q \rVert^2t/2)}f_{u(t)}(x - qt)$ is an $\mathbf{H}^s$-solution on $I$.
   - (iv) For $\alpha > 0$, $\alpha u$ is an $\mathbf{H}^s$-solution of the equation with $\kappa$ replaced by $\alpha^{-2\sigma}\kappa$.
:::

## 직관

보통의 슈뢰딩거 방정식에서는 퍼텐셜이 밖에서 주어집니다. 여기서는 파동이 스스로 퍼텐셜 $\kappa|u|^{2\sigma}$을 만듭니다. 파동이 센 곳에 $\kappa < 0$이면 우물이 생겨 파동을 더 끌어모으고, $\kappa > 0$이면 언덕이 생겨 밀어냅니다. 앞의 것을 모이는 쪽, 뒤의 것을 흩어지는 쪽이라 부릅니다. 눈덩이가 굴러가며 커지듯 모이는 쪽에서는 센 곳이 더 세질 수 있습니다.

짧은 시각의 해는 이 효과를 작은 되먹임으로 보아 만듭니다. 자유로운 해를 넣어 퍼텐셜을 계산하고, 그 퍼텐셜로 해를 고치고, 고친 해로 다시 퍼텐셜을 계산합니다. $T$가 작으면 한 번 고칠 때마다 바뀌는 양이 반보다 더 줄어 한 함수로 모입니다. 해가 클수록 되먹임이 세므로 허용되는 $T$는 $\lVert u_0 \rVert_s^{2\sigma}$에 반비례합니다.

(2)는 이 방법에서 바로 나옵니다. 시각 $t$에서 노름이 $R$이면 거기서부터 적어도 $c/(|\kappa|R^{2\sigma})$만큼 더 갈 수 있습니다. 해가 $T_+$에서 끝난다면 남은 시간이 $0$으로 가고 있으므로 노름이 커지고 있어야 합니다. 해가 노름이 유계인 채로 갑자기 사라지는 일은 없습니다.

(4)는 처음에 보기에는 놀랍습니다. 더 매끄러운 노름은 더 빨리 커질 수 있을 것 같기 때문입니다. 그런데 곱의 노름을 누를 때 인수 하나에만 $\lVert \cdot \rVert_r$을 쓰고 나머지에는 크기만 재는 $A$를 쓰면, $\lVert u \rVert_r$의 부등식이 일차가 됩니다. 일차의 부등식은 유한한 시간에 발산하지 않습니다. 그래서 거친 노름이 살아 있는 동안은 매끄러운 노름도 살아 있습니다.

처음값이 $\mathbf{H}^1$의 원소일 때가 에너지의 눈으로는 가장 자연스럽습니다. $n = 1$이면 $1 > \frac12$이므로 이 항목이 그 경우를 다룹니다. $n = 2$나 $n = 3$에서 $\mathbf{H}^1$의 처음값을 다루려면 시간과 공간에서 함께 잰 더 섬세한 어림이 필요하고, 이 강의에서는 다루지 않습니다.

## 증명

:::idea
$\mathbf{H}^s$는 $s > \frac n2$일 때 곱에 대하여 닫혀 있으므로 $\mathsf{N}$은 유계집합에서 립시츠이다. $U_0(t)$는 $\mathbf{H}^s$의 노름을 지키므로 적분방정식은 짧은 구간에서 축소 사상의 고정점 문제가 된다.
:::

:::hint
시각 $b$까지의 해와 $b$에서 시작하는 해를 이어 붙이면 더 긴 해가 된다. 그래서 짧은 구간의 존재만으로 최대 해를 만들 수 있다.
:::

:::hint
(4)에서는 $\lVert J(fg) \rVert_r \le M_r\bigl(A(u)\lVert v \rVert_r + A(v)\lVert u \rVert_r\bigr)$을 되풀이해 쓴다. 여기서 $A$가 곱에 대하여 $A(J(fg)) \le A(u)A(v)$라는 것이 필요하다.
:::

:::proof
아래에서 "소볼레프 항목"은 [[sobolev-spaces-on-rn-by-fourier|푸리에 변환으로 적는 소볼레프 공간]]이고, $C_s$, $M_s$, $c_{n,s}$는 그 (4)와 (6)의 상수이다. $g(\xi) = 2\pi^2\lVert \xi \rVert^2$으로 쓴다.

**준비.** (가) *$\mathbf{H}^r$에서의 자유 군.* $r \ge 0$이라 하자. $\varpi^{-r}$은 유계이고 $0$이 되지 않으므로 $W_r = \mathbf{F}^{-1}\mathsf{M}_{\varpi^{-r}}\mathbf{F}$는 $\mathbf{L}^2$에서 $\mathbf{H}^r$로 가는 전단사이고 $\lVert W_rz \rVert_r = \lVert z \rVert$이다([[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (7)). $U_0(t)W_r = W_rU_0(t)$이므로 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (6)의 (iv)에 의해 $U_0(t)$를 $\mathbf{H}^r$로 제한한 것은 $\mathbf{H}^r$의 유니터리 군이다. 그 생성작용소는 $W_r\mathbf{H}^2 = \mathbf{H}^{r+2}$에서 정해진 $-\frac12\operatorname{lap}$이다([[free-schrodinger-equation|자유 슈뢰딩거 방정식]]의 (1)).

(나) *곱의 어림.* $|z|^{2\sigma}z = z^{\sigma+1}\overline{z}^\sigma$이므로 $\mathsf{N}(u)$는 $f_u$와 $\overline{f_u}$를 모두 $2\sigma + 1$개 곱한 것에 $\kappa$를 곱한 것이다. 인수를 하나씩 바꾸며 소볼레프 항목의 (6)의 (i)을 쓰면, $\lVert u \rVert_s, \lVert v \rVert_s \le R$일 때
$$
\begin{aligned}
&\lVert \mathsf{N}(u) \rVert_s \le |\kappa|C_s^{2\sigma}R^{2\sigma}\lVert u \rVert_s, \\
&\lVert \mathsf{N}(u) - \mathsf{N}(v) \rVert_s \\
&\ \le (2\sigma + 1)|\kappa|C_s^{2\sigma}R^{2\sigma}\lVert u - v \rVert_s
\end{aligned}
\quad (*)
$$
이다. 특히 $\mathsf{N} : \mathbf{H}^s \to \mathbf{H}^s$는 연속이고, $u : I \to \mathbf{H}^s$가 연속이면 진술의 피적분함수도 연속이다([[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (1)의 (i)).

(다) *$A$와 곱.* $A$는 상한으로 정해지므로 $A(u + v) \le A(u) + A(v)$이고 $A(u) \le c_{n,s}\lVert u \rVert_s$이다. 따라서 $|A(u) - A(v)| \le c_{n,s}\lVert u - v \rVert_s$이고 $A$는 $\mathbf{H}^s$에서 연속이다. $\mathbf{F}\overline{u} = R\,\overline{\mathbf{F}u}$이므로 $A(\overline{u}) = A(u)$이다. $u = J\varphi$, $v = J\psi$이고 $\varphi, \psi \in C_c^\infty(\mathbb{R}^n; \mathbb{C})$이면 $\mathsf{F}\varphi$, $\mathsf{F}\psi$는 급감소함수이고 $\mathsf{F}(\varphi\psi) = \mathsf{F}\varphi * \mathsf{F}\psi$이다([[convolution-on-rn|ℝⁿ 의 합성곱]]의 (2)에 의해 두 쪽의 푸리에 변환이 모두 $(\varphi\psi)(-x)$이고, [[fourier-inversion-on-rn|푸리에 반전 공식]]의 (5)에 의해 변환은 [[rapidly-decreasing-functions-on-rn|급감소함수]] 위에서 단사이다). 같은 합성곱의 (2)와 소볼레프 항목의 (6)의 (ii)에 의해
$$
\begin{aligned}
A(J(\varphi\psi)) &= \int|\mathsf{F}\varphi * \mathsf{F}\psi| \\
&\le \int|\mathsf{F}\varphi|\int|\mathsf{F}\psi| \\
&= A(J\varphi)A(J\psi)
\end{aligned}
$$
이다. $J C_c^\infty$은 $\mathbf{H}^s$에서 조밀하고 곱과 $A$가 $\mathbf{H}^s$에서 연속이므로, 모든 $u, v \in \mathbf{H}^s$에서 $A(J(f_uf_v)) \le A(u)A(v)$이다.

(라) *한 인수만 세게 재는 어림.* $u \in \mathbf{H}^s$이고 $w_k$가 $f_u$ 또는 $\overline{f_u}$인 인수 $k$개의 곱이 주는 원소이면
$$
\lVert w_k \rVert_s \le kM_s^{k-1}A(u)^{k-1}\lVert u \rVert_s
$$
이다. $k = 1$이면 등호이다. $k - 1$에서 성립하면 소볼레프 항목의 (6)의 (ii)와 (다)에 의해
$$
\begin{aligned}
\lVert w_k \rVert_s &\le M_sA(u)^{k-1}\lVert u \rVert_s \\
&\quad + M_sA(u)\lVert w_{k-1} \rVert_s
\end{aligned}
$$
이고 $M_s \ge 1$이므로 $k$에서도 성립한다. $C = (2\sigma + 1)M_s^{2\sigma}$으로 두면 $\lVert \mathsf{N}(u) \rVert_s \le C|\kappa|A(u)^{2\sigma}\lVert u \rVert_s$이다.

**(6)의 (i).** $u$가 $I$에서의 $\mathbf{H}^s$-해이고 $t_0 \in I$라 하자. $U_0(t - t_0)$을 $u(t_0)$의 식에 쓰고 $u(t)$의 식에서 빼면
$$
\begin{aligned}
(\dagger)\quad &u(t) = U_0(t - t_0)u(t_0) \\
&\ - i\int_{t_0}^tU_0(t - \tau)\mathsf{N}(u(\tau))\,d\tau
\end{aligned}
$$
이다(유계 작용소는 [[integral-of-a-banach-valued-function|적분]] 안으로 들어간다). 이것이 $u(t_0 + t)$가 해라는 말이다. $\overline{U_0(t)z} = U_0(-t)\overline{z}$이고([[fourier-transform-on-l2-of-rn|𝐋²(ℝⁿ) 의 푸리에 변환]]의 (5)의 (iii)을 $m = e^{-itg}$에 쓴다) $\overline{\mathsf{N}(z)} = \mathsf{N}(\overline{z})$이므로 $\overline{u(-t)}$도 해이다. $c_0\tau_a$는 $\mathbf{H}^s$의 노름을 지키고 $U_0(t)$, $\mathsf{N}$과 순서를 바꿀 수 있다.

**(1).** (i)의 시간 반전 때문에 $t \ge 0$인 쪽만 보면 된다.

*유일성.* 두 $\mathbf{H}^s$-해 $u$, $v$의 처음값이 같고 둘 다 $[0, b]$에서 정해져 있다고 하자. 거기서 노름이 $R$ 이하가 되게 $R$을 잡고 $L = (2\sigma + 1)|\kappa|C_s^{2\sigma}R^{2\sigma}$으로 두면 $(*)$에 의해 $\lVert u(t) - v(t) \rVert_s \le L\int_0^t\lVert u - v \rVert_s$이고, [[gronwall-inequality|그론월 부등식]]의 (1)에 의해 $[0, b]$에서 $u = v$이다.

*짧은 구간의 존재.* $\kappa \ne 0$이고 $u_0 \ne 0$이라 하자. $R = \lVert u_0 \rVert_s$,
$$
\begin{gathered}
c = \frac{1}{(2\sigma + 1)2^{2\sigma+1}C_s^{2\sigma}}, \\
b = \frac{c}{|\kappa|R^{2\sigma}}
\end{gathered}
$$
로 둔다. 노름이 $2R$ 이하인 연속함수 $[0, b] \to \mathbf{H}^s$ 전체의 집합 $X$는 노름의 차의 최댓값을 거리로 하여 완비이다([[space-of-continuous-maps|유계인 연속 사상의 공간]]의 (4)). $v \in X$를 적분방정식의 오른쪽(처음값은 $u_0$)으로 보내는 사상을 $\Phi$라 하자. $(*)$를 $2R$로 쓰면
$$
\begin{aligned}
&\lVert \Phi(v)(t) \rVert_s \\
&\ \le R + b|\kappa|C_s^{2\sigma}(2R)^{2\sigma+1} \le 2R, \\
&\lVert \Phi(v)(t) - \Phi(w)(t) \rVert_s \\
&\ \le b(2\sigma + 1)|\kappa|C_s^{2\sigma}(2R)^{2\sigma} \\
&\qquad \cdot \max\lVert v - w \rVert_s
\end{aligned}
$$
이고 마지막 줄의 계수는 $\frac12$이다. [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 $[0, b]$에서의 $\mathbf{H}^s$-해가 있다.

*최대 해.* 처음값이 $u_0$인 $\mathbf{H}^s$-해가 $[0, b']$에서 있는 $b' > 0$ 전체의 상한을 $T_+$라 하자. 유일성에 의해 이 해들은 서로 맞으므로 $[0, T_+)$에서의 해 $u$가 정해진다. 해가 $[0, b']$에서 있으면, 처음값이 $u(b')$인 짧은 해를 $b'$에서 이어 붙인 것은 $(\dagger)$와 같은 계산으로 $[0, b'']$에서의 해이고 $b'' > b'$이다. 그래서 $b' < T_+$이다. 위의 $b$에도 이것을 쓰면 $T_+ > b$이다. $\kappa = 0$이거나 $u_0 = 0$이면 $U_0(t)u_0$이 모든 시각에서의 해이다.

**(2).** $0 \le t < T_+ < \infty$라 하자. $\kappa \ne 0$이고, $u(t) = 0$이면 유일성에 의해 해가 계속되므로 $u(t) \ne 0$이다. $u(t)$에서 시작하는 최대 해의 끝 시각은 $T_+ - t$이므로 (1)의 부등식에서 첫 식을 얻고, 그것은 $t \to T_+$일 때 $\infty$로 간다. (라)에 의해
$$
\begin{aligned}
&\lVert u(t) \rVert_s \le \lVert u(0) \rVert_s \\
&\quad + C|\kappa|\int_0^tA(u(\tau))^{2\sigma}\lVert u(\tau) \rVert_s\,d\tau
\end{aligned}
$$
이고 $A(u(\tau))$는 연속이므로 [[gronwall-inequality|그론월 부등식]]의 (1)에서 마지막 부등식을 얻는다. $\lVert u(t) \rVert_s \to \infty$이므로 그 안의 적분도 $\infty$로 간다. $t \le 0$에서는 시간을 뒤집는다.

**(3).** $[0, b]$에서 보인다. 음의 쪽은 시간을 뒤집는다. $R = 1 + \max_{[0, b]}\lVert u(t) \rVert_s$, $L = (2\sigma + 1)|\kappa|C_s^{2\sigma}R^{2\sigma}$, $C' = e^{Lb}$, $\eta = \frac{1}{2C'}$로 둔다. $v$의 끝 시각을 $T'$이라 하고, $0 \le t \le b$, $t < T'$인 $t$ 가운데 $[0, t]$에서 $\lVert v - u \rVert_s \le 1$인 것 전체의 집합을 $E$라 하자. $E$는 $0$을 원소로 갖는 구간이다. $t \in E$이면 $[0, t]$에서 두 해의 노름이 $R$ 이하이므로 $(*)$와 그론월 부등식에 의해
$$
\begin{aligned}
\lVert v(t) - u(t) \rVert_s &\le e^{Lt}\lVert v_0 - u_0 \rVert_s \\
&\le \tfrac12
\end{aligned}
$$
이다. 차가 연속이므로 $E$는 $[0, b] \cap [0, T')$에서 열린집합이면서 닫힌집합이고, 따라서 그 전체이다. $T' \le b$이면 $[0, T')$에서 $\lVert v \rVert_s \le R$이 되어 (2)에 어긋난다. 그래서 $T' > b$이고 $E = [0, b]$이다.

**(4).** $\mathbf{H}^r$-해는 $\mathbf{H}^s$-해이다. $\mathbf{H}^r$에서 $\mathbf{H}^s$로 가는 포함이 유계여서 두 공간에서 잰 적분이 같기 때문이다. $\mathbf{H}^r$-해의 끝 시각을 $T_+'$이라 하면 $T_+' \le T_+$이고 $[0, T_+')$에서 두 해는 같다. $T_+' < T_+$라 하자. $[0, T_+']$에서 $u$는 $\mathbf{H}^s$의 값을 갖는 연속함수이므로 $A(u)$는 유계이다. 그런데 $T_+' < \infty$이므로 (2)를 $r$에 쓰면 $\int_0^tA(u)^{2\sigma}$이 $\infty$로 가야 한다. 모순이므로 $T_+' = T_+$이다. 음의 쪽도 같다.

**(5).** (i) [[free-schrodinger-equation|자유 슈뢰딩거 방정식]]의 (3)을 $F(t) = \mathsf{N}(u(t))$에 쓴 것이다. $\mathbf{L}^2$에서 잰 적분과 $\mathbf{H}^s$에서 잰 적분은 같다. (ii) (가)를 $r = s - 2$로 쓰고 $f(t) = \mathsf{N}(u(t))$라 하자. $f$는 $\mathbf{H}^s$의 값을 갖는 연속함수이므로 모든 $f(t)$가 생성작용소의 정의역에 있고 생성작용소를 쓴 것도 $\mathbf{H}^{s-2}$에서 연속이다. $u(0) \in \mathbf{H}^s$이므로 [[unitary-groups-and-their-generators|유니터리 군과 생성작용소]]의 (5)의 (ii)에서 결론을 얻는다.

(iii) 길이가 $2$ 이하인 번호 열 $\alpha$에서 $\partial_\alpha f_{u(t)}$는 $\mathsf{D}_\alpha u(t) \in \mathbf{H}^{s-2}$의 함수이고(소볼레프 항목의 (4)의 (iii)) $t$를 $\mathsf{D}_\alpha u(t)$로 보내는 함수는 $\mathbf{H}^{s-2}$에서 연속이다. $s - 2 > \frac n2$이므로 $\mathbf{H}^{s-2}$에서의 거리는 함수의 차의 상한을 누른다. 그래서 $h(x, t) = \partial_\alpha f_{u(t)}(x)$는
$$
\begin{aligned}
&|h(x, t) - h(x_1, t_1)| \\
&\ \le \sup_y|h(y, t) - h(y, t_1)| \\
&\quad + |h(x, t_1) - h(x_1, t_1)|
\end{aligned}
$$
에 의해 $(x, t)$의 연속함수이다. (ii)에 의해 차분몫 $\frac1k(u(t + k) - u(t))$는 $\mathbf{H}^{s-2}$에서 $u'(t)$로 수렴하므로 함수로도 고르게 수렴하고, $\partial_tu$가 있으며 $u'(t)$의 함수와 같다. (ii)의 등식을 함수로 읽으면 모든 점에서 방정식이 된다.

**(6)의 나머지.** (ii) $\mathbf{F}\delta_{1/\mu}z = \mu^{-n}\delta_\mu\mathbf{F}z$이고 $g(\xi) = \mu^2g(\xi/\mu)$이므로 $U_0(t)\delta_{1/\mu} = \delta_{1/\mu}U_0(\mu^2t)$이다. $\delta_{1/\mu}$은 $\mathbf{H}^s$에서 유계이고 $\mathsf{N}(\mu^{1/\sigma}\delta_{1/\mu}z) = \mu^{2+1/\sigma}\delta_{1/\mu}\mathsf{N}(z)$이다. $u(\mu^2t)$의 적분방정식에 $\mu^{1/\sigma}\delta_{1/\mu}$을 쓰고 적분의 변수를 $\mu^2\tau$로 바꾸면 $w$의 적분방정식이 된다. $\lVert \delta_{1/\mu}z \rVert = \mu^{-n/2}\lVert z \rVert$이므로 노름의 식이 나온다.

(iii) $\epsilon_q(x) = e^{i\langle q, x \rangle}$으로 쓰고 $\mathsf{G}(t) = e^{-i\lVert q \rVert^2t/2}\mathsf{M}_{\epsilon_q}\tau_{qt}$로 두면 $w(t) = \mathsf{G}(t)u(t)$이다. $\mathbf{F}$를 쓰면 $\mathsf{M}_{\epsilon_q}$는 $\tau_{q/(2\pi)}$가 된다. $\xi = \eta + \frac{q}{2\pi}$로 쓰면 $g(\xi) = g(\eta) + 2\pi\langle \eta, q \rangle + \frac12\lVert q \rVert^2$이고, $e^{-2\pi it\langle \eta, q \rangle}$을 곱하는 것은 $\tau_{qt}$에 해당하므로 $U_0(t)\mathsf{M}_{\epsilon_q} = \mathsf{G}(t)U_0(t)$이다. 그래서
$$
\begin{aligned}
&\mathsf{G}(t)U_0(t - \tau) \\
&\ = U_0(t)\mathsf{M}_{\epsilon_q}U_0(-\tau) \\
&\ = U_0(t - \tau)\mathsf{G}(\tau)
\end{aligned}
$$
이다. $\mathsf{G}(\tau)\mathsf{N}(z) = \mathsf{N}(\mathsf{G}(\tau)z)$이므로 $u$의 적분방정식에 $\mathsf{G}(t)$를 쓰면 $w$의 적분방정식이 된다. $\mathsf{G}(t)$가 $\mathbf{H}^s$에서 유계이고 $t$에 대하여 점마다 연속이라는 것은 $\varpi(\eta + \frac{q}{2\pi}) \le (1 + \lVert q \rVert)\varpi(\eta)$와, 변환 쪽에서 $\tau_{qt}$가 절댓값 $1$인 함수의 곱셈 군이라는 것([[multiplication-by-unbounded-functions-in-l2|유계가 아닌 함수를 𝐋² 에서 곱하기]]의 (6)의 (i))에서 나온다. 따라서 $w$는 연속이다.

(iv) $\alpha\kappa|f|^{2\sigma}f = \alpha^{-2\sigma}\kappa|\alpha f|^{2\sigma}\alpha f$이다.
:::

## 예시와 반례

:::example[존재 시각의 아래 한계는 아주 조심스럽다]
$n = 1$, $s = 1$, $\sigma = 1$, $\kappa = -1$이라 합시다. $c_{1,1}^2 = \frac12$, $M_1 = 1$이므로 $C_1 = \sqrt2$이고 증명의 상수는 $c = \frac{1}{3\cdot8\cdot2} = \frac{1}{48}$입니다. $f(x) = \dfrac{1}{\cosh x}$이면 $\lVert u_0 \rVert^2 = 2$, $\lVert \mathsf{D}u_0 \rVert^2 = \frac23$이므로 $\lVert u_0 \rVert_1^2 = \frac83$이고, (1)이 보장하는 시각은 $\frac{1}{48}\cdot\frac38 = \frac{1}{128}$입니다.

실제로는 $u(x, t) = \dfrac{e^{it/2}}{\cosh x}$가 해이고 모든 시각에 있습니다. $f'' = f - 2f^3$이어서 $-\frac12f'' - f^3 = -\frac12f$이기 때문입니다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2), (4)). 국소 존재 정리는 해가 얼마나 오래 사는지를 알려 주지 않습니다. 그것은 보존되는 양이 정합니다.
:::

:::example[크기를 바꾸면 수명도 바뀐다]
(6)의 (ii)에서 $w$의 끝 시각은 $\mu^{-2}T_+$입니다. 처음값을 $\mu$배로 좁히고 $\mu^{1/\sigma}$배로 키우면 모든 일이 $\mu^2$배 빨리 일어납니다. $n\sigma = 2$이면 이때 $\lVert w(0) \rVert = \lVert u(0) \rVert$입니다. 그래서 $n\sigma = 2$이고 폭발하는 해가 하나라도 있으면, $\lVert u_0 \rVert$가 같으면서 얼마든지 짧은 시각에 폭발하는 해가 있습니다. 존재 시각을 $\lVert u_0 \rVert$만으로 아래에서 누를 수 없다는 뜻입니다.
:::

:::counterexample[퍼지지 않는 해는 이 틀에 들지 않는다]
$a \ne 0$이 복소수이면 $u(x, t) = ae^{-i\kappa|a|^{2\sigma}t}$는 모든 점에서 방정식을 만족합니다. 그러나 $\int|u|^2$이 유한하지 않으므로 어느 시각에도 $\mathbf{H}^s$의 원소가 아니고, (1)의 유일성은 이 해에 대해 아무 말도 하지 않습니다. 원 위에서는 상수함수도 제곱적분가능하므로 사정이 다릅니다.
:::

:::counterexample[거듭제곱의 절댓값을 떼면 보존이 깨진다]
$\kappa \ne 0$일 때 $\kappa|u|^{2\sigma}u$를 $\kappa u^{2\sigma+1}$로 바꾸어도 곱의 어림은 그대로여서 짧은 시각의 해는 같은 방법으로 얻습니다. 그러나 (6)의 (i)의 $c_0u$는 대개 해가 아니고 갈릴레이 변환도 잃습니다. $x$에 의존하지 않는 해로 보면 $iy' = \kappa y^3$에서는 $(y^{-2})' = 2i\kappa$, 곧 $y(t)^{-2} = y(0)^{-2} + 2i\kappa t$입니다. 예를 들어 $y(0)^{-2} = -2i\kappa$이면 시각 $1$에 $|y|$가 발산합니다. $|y|^2y$에서는 $|y|$가 변하지 않습니다. 이 항목의 (1)–(4)는 이런 차이를 보지 못합니다.
:::

## 확인 질문

:::check[$n = 3$이고 $u_0 \in \mathbf{H}^2$이면 (1)을 쓸 수 있는가? $u_0 \in \mathbf{H}^1$이면 어떤가?]
$2 > \frac32$이므로 앞의 것은 됩니다. $1 < \frac32$이므로 $\mathbf{H}^1$에서는 이 정리를 쓸 수 없습니다. $\mathbf{H}^1$의 원소는 연속함수가 아닐 수 있고 $|f|^{2\sigma}f$가 다시 $\mathbf{H}^1$에 드는지도 알 수 없습니다.
:::

:::check[처음값이 모든 $\mathbf{H}^k$에 드는 해가 시각 $T_+ < \infty$에 폭발한다. $\lVert u(t) \rVert_5$는 유계인데 $\lVert u(t) \rVert_6$만 발산할 수 있는가($n = 1$)?]
없습니다. $T_+$는 (4)에 의해 $s$에 따라 변하지 않고, (2)를 $s = 5$에 쓰면 $\lVert u(t) \rVert_5 \to \infty$입니다. $s = 1$에 쓰면 $\lVert u(t) \rVert_1$도 발산합니다.
:::
