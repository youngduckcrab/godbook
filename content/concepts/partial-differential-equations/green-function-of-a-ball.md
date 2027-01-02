---
title: 공의 그린 함수
title_en: Green's Function of a Ball
aliases: [공의 영상 전하, 구면 반사, 켈빈의 영상, Green's function for the ball, image charge of a sphere]
kind: theorem
field: partial-differential-equations
msc: ["35J08", "31B10", "35J05"]
level: grad
summary: "이차원 이상의 공간에서 중심이 원점이고 반지름이 R 인 공의 그린 함수를 구한다. 극 y 를 구면에 대해 반사한 점 R²y/|y|² 에 크기를 알맞게 고친 점 자료 하나를 놓으면 구면에서 두 퍼텐셜이 지워진다. 얻은 함수가 음수이고 대칭이라는 것과 구면에서의 바깥 방향 미분계수를 계산하고, 접지한 도체 공 밖에 놓인 점전하의 영상 전하를 얻는다."
requires: [green-function-of-a-bounded-domain, representation-by-green-functions, fundamental-solution-of-the-laplacian, green-function-of-a-disc, harmonic-function-in-rn, maximum-principle-on-a-compact-set, cauchy-schwarz-inequality, standard-inner-product, norm-in-inner-product-space, standard-basis, open-ball, vector-fields-and-forms, polar-coordinates-in-rn, smooth-map-on-a-subset]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dirichlet Problem in a Ball 소절, 두 거리의 비교(label laplace_diric_ball) laplace.tex:2432–2452, 공의 그린 함수 laplace.tex:2454–2624, 대칭에 관한 Remark laplace.tex:2626–2630, 법선도함수의 계산 laplace.tex:2660–2693"
    checked: original
    note: "반사점과 크기를 고친 점 자료로 공의 그린 함수를 만드는 방법은 출처와 같다. 출처는 반지름이 1 인 공에서 x 를 고정하고 반사하며, 이 항목은 반지름이 R 인 공에서 극 y 를 반사한다. 출처의 Remark 는 대칭을 두 거리의 비교와 비슷한 항등식으로 바로 확인할 수 있다고 적고, (2)의 대칭이 그것이다. 중심에 놓인 극을 따로 나누지 않아도 되도록, 반사점까지의 거리에 |y|/R 를 곱한 양을 하나의 식으로 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이고 $R > 0$이다. 기본해 $\mathfrak{v}$와 $\kappa_n$은 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]], 그린 함수는 [[green-function-of-a-bounded-domain|유계 열린집합의 그린 함수]]의 것이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$은 그 [[norm-in-inner-product-space|노름]], $e_1$은 [[standard-basis|표준기저]]의 첫째 벡터, $B(0, R)$와 $C(0, R)$는 [[open-ball|열린 공과 닫힌 공]]이다.

$x, y \in \mathbb{R}^n$에 대하여
$$
\begin{aligned}
\gamma_R(x, y) &= R^2 - 2\langle x, y \rangle \\
&\quad + \frac{\lVert x \rVert^2\lVert y \rVert^2}{R^2}
\end{aligned}
$$
로 쓴다. 이 이름은 이 항목에서만 쓴다. $y \ne 0$이면
$$
y^* = \frac{R^2}{\lVert y \rVert^2}\,y
$$
로 두고 구면에 대한 $y$의 **반사점**이라 한다. 다음 등식이 성립한다.
$$
\begin{gathered}
\gamma_R(x, y) = \frac{\lVert y \rVert^2}{R^2}\,\lVert x - y^* \rVert^2 \quad (y \ne 0), \\
\begin{aligned}
&\gamma_R(x, y) - \lVert x - y \rVert^2 \\
&\quad = \frac{(R^2 - \lVert x \rVert^2)(R^2 - \lVert y \rVert^2)}{R^2}
\end{aligned}
\end{gathered}
$$

1. (**공의 그린 함수**) $y \in B(0, R)$, $x \in C(0, R)$, $x \ne y$이면
   $$
   \begin{aligned}
   &\mathfrak{G}_{B(0, R)}(x, y) \\
   &\quad = \mathfrak{v}(x - y) \\
   &\qquad - \mathfrak{v}\Bigl(\frac{\lVert y \rVert}{R}(x - y^*)\Bigr)
   \end{aligned}
   $$
   이다. $y = 0$이면 둘째 항을 $\mathfrak{v}(Re_1)$로 읽는다. 곧 $n \ge 3$이면
   $$
   \begin{aligned}
   &\mathfrak{G}_{B(0, R)}(x, y) = -\frac{1}{(n - 2)n\kappa_n} \\
   &\quad \cdot \Bigl(\frac{1}{\lVert x - y \rVert^{n-2}} \\
   &\qquad\quad - \frac{1}{\gamma_R(x, y)^{(n-2)/2}}\Bigr)
   \end{aligned}
   $$
   이고, $n = 2$이면
   $$
   \mathfrak{G}_{B(0, R)}(x, y) = \frac{1}{4\pi}\ln\frac{\lVert x - y \rVert^2}{\gamma_R(x, y)}
   $$
   이다.
2. (부호와 대칭) $x, y \in B(0, R)$, $x \ne y$이면 $\mathfrak{G}_{B(0, R)}(x, y) < 0$이고 $\mathfrak{G}_{B(0, R)}(x, y) = \mathfrak{G}_{B(0, R)}(y, x)$이다.
3. (**구면에서의 미분계수**) $x \in B(0, R)$라 하자. $y$의 함수 $\mathfrak{G}_{B(0, R)}(x, y)$는 (1)의 식에 의해 $C(0, R)$의 둘레에서 $x$를 뺀 곳의 매끄러운 함수로 넓혀진다. $\lVert y \rVert = R$이면 $y$에서 그 그래디언트는
   $$
   \frac{R^2 - \lVert x \rVert^2}{n\kappa_nR^2\lVert x - y \rVert^n}\,y
   $$
   이고, 바깥 법선 $y/R$ 방향의 미분계수는
   $$
   \frac{R^2 - \lVert x \rVert^2}{n\kappa_nR\,\lVert x - y \rVert^n}
   $$
   이다.
4. (원판) $n = 2$, $R = 1$이면 $\mathfrak{G}_{B(0, 1)}$은 [[green-function-of-a-disc|원판의 그린 함수]]의 $\mathfrak{G}$와 같다.
5. (**영상 전하**) $n = 3$이고 $q$가 실수, $y \in \mathbb{R}^3$, $a = \lVert y \rVert > R$라 하자. $\lVert x \rVert \ge R$, $x \ne y$에서
   $$
   \begin{aligned}
   V(x) &= \frac{q}{4\pi\lVert x - y \rVert} \\
   &\quad - \frac{qR/a}{4\pi\lVert x - y^* \rVert}
   \end{aligned}
   $$
   로 두면, $V$는 $\{x : \lVert x \rVert > R\} - \{y\}$에서 조화이고 $\lVert x \rVert = R$에서 $0$이며 $\lVert x \rVert \to \infty$일 때 $0$으로 간다. 이 세 조건을 만족하고 $y$의 둘레에서 $\frac{q}{4\pi\lVert x - y \rVert}$와의 차가 조화함수로 넓혀지며 $\{x : \lVert x \rVert \ge R\} - \{y\}$에서 연속인 함수는 $V$뿐이다. $-qR/a$를 **영상 전하**(image charge)라 하고 그 자리 $y^*$의 중심에서의 거리는 $R^2/a$이다.

중심이 $p$인 공 $B(p, R)$의 그린 함수는 $\mathfrak{G}_{B(0, R)}(x - p, y - p)$이다. $n = 1$이면 공 $B(0, R)$는 구간이고 그 그린 함수는 유계 열린집합의 그린 함수의 (5)에 있다.
:::

:::english
Let $n \ge 2$ and $R > 0$. The fundamental solution $\mathfrak{v}$ and $\kappa_n$ are those of the entry on the fundamental solution of the Laplacian, and the Green's function is that of the entry on the Green's function of a bounded open set. $\langle \cdot, \cdot \rangle$ is the standard inner product, $\lVert \cdot \rVert$ its norm, $e_1$ the first vector of the standard basis, and $B(0, R)$, $C(0, R)$ are the open and closed balls.

For $x, y \in \mathbb{R}^n$ write $\gamma_R(x, y) = R^2 - 2\langle x, y \rangle + \frac{\lVert x \rVert^2\lVert y \rVert^2}{R^2}$; this name is used only in this entry. For $y \ne 0$ put $y^* = \frac{R^2}{\lVert y \rVert^2}y$ and call it the **reflected point** of $y$ in the sphere. Then $\gamma_R(x, y) = \frac{\lVert y \rVert^2}{R^2}\lVert x - y^* \rVert^2$ for $y \ne 0$, and $\gamma_R(x, y) - \lVert x - y \rVert^2 = \frac{(R^2 - \lVert x \rVert^2)(R^2 - \lVert y \rVert^2)}{R^2}$.

1. (**Green's function of a ball**) If $y \in B(0, R)$, $x \in C(0, R)$ and $x \ne y$, then $\mathfrak{G}_{B(0, R)}(x, y) = \mathfrak{v}(x - y) - \mathfrak{v}\bigl(\frac{\lVert y \rVert}{R}(x - y^*)\bigr)$, where for $y = 0$ the second term is read as $\mathfrak{v}(Re_1)$. That is, for $n \ge 3$ it is $-\frac{1}{(n - 2)n\kappa_n}\bigl(\frac{1}{\lVert x - y \rVert^{n-2}} - \frac{1}{\gamma_R(x, y)^{(n-2)/2}}\bigr)$, and for $n = 2$ it is $\frac{1}{4\pi}\ln\frac{\lVert x - y \rVert^2}{\gamma_R(x, y)}$.
2. (Sign and symmetry) If $x, y \in B(0, R)$ and $x \ne y$, then $\mathfrak{G}_{B(0, R)}(x, y) < 0$ and $\mathfrak{G}_{B(0, R)}(x, y) = \mathfrak{G}_{B(0, R)}(y, x)$.
3. (**Derivative on the sphere**) Let $x \in B(0, R)$. By the formula in (1), the function $\mathfrak{G}_{B(0, R)}(x, y)$ of $y$ extends to a smooth function on a neighbourhood of $C(0, R)$ with $x$ removed. If $\lVert y \rVert = R$, its gradient at $y$ is $\frac{R^2 - \lVert x \rVert^2}{n\kappa_nR^2\lVert x - y \rVert^n}\,y$, and its derivative in the direction of the outward normal $y/R$ is $\frac{R^2 - \lVert x \rVert^2}{n\kappa_nR\lVert x - y \rVert^n}$.
4. (The disc) If $n = 2$ and $R = 1$, then $\mathfrak{G}_{B(0, 1)}$ equals the function $\mathfrak{G}$ of the entry on the Green's function of a disc.
5. (**Image charge**) Let $n = 3$, let $q$ be real, $y \in \mathbb{R}^3$ and $a = \lVert y \rVert > R$. For $\lVert x \rVert \ge R$, $x \ne y$, put $V(x) = \frac{q}{4\pi\lVert x - y \rVert} - \frac{qR/a}{4\pi\lVert x - y^* \rVert}$. Then $V$ is harmonic on $\{x : \lVert x \rVert > R\} - \{y\}$, is $0$ for $\lVert x \rVert = R$, and tends to $0$ as $\lVert x \rVert \to \infty$. It is the only function with these three properties that is continuous on $\{x : \lVert x \rVert \ge R\} - \{y\}$ and whose difference from $\frac{q}{4\pi\lVert x - y \rVert}$ extends to a harmonic function near $y$. The number $-qR/a$ is called the **image charge**; its position $y^*$ is at distance $R^2/a$ from the centre.

The Green's function of the ball $B(p, R)$ with centre $p$ is $\mathfrak{G}_{B(0, R)}(x - p, y - p)$. For $n = 1$ the ball $B(0, R)$ is an interval, whose Green's function is in (5) of the entry on the Green's function of a bounded open set.
:::

## 직관

공 안의 점 $y$에 놓인 자료를 구면에서 지우려면 공 밖에 다른 자료를 놓아야 합니다. 공 밖에 놓은 자료의 퍼텐셜은 공 안에서 조화이므로 방정식을 건드리지 않습니다. 어디에, 얼마를 놓아야 할까요?

구면의 점 $x$에서 $y$까지의 거리와 $y^*$까지의 거리의 비는 $x$에 따르지 않고 언제나 $\lVert y \rVert : R$입니다. $0$, $y$, $x$를 꼭짓점으로 하는 삼각형과 $0$, $x$, $y^*$를 꼭짓점으로 하는 삼각형이 닮았기 때문입니다. 그러므로 $y^*$까지의 거리에 $\lVert y \rVert/R$를 곱하면 구면 위에서 $y$까지의 거리와 꼭 같아지고, 기본해는 거리만의 함수이니 두 값이 지워집니다.

$n \ge 3$이면 거리에 곱한 상수는 퍼텐셜의 크기로 나오므로 "크기를 고친 전하 하나"가 됩니다. $n = 2$이면 로그가 곱을 합으로 바꾸므로 전하의 크기는 그대로이고 상수가 하나 더해집니다.

:::figure{name="green-function-of-a-ball" alt="단위공 안에 극 y가, 공 밖의 같은 반직선 위에 반사점 y*가 있다. 구면 위의 점 x에서 y와 y*로 선분이 그어져 있고, 아래의 두 막대는 길이가 같다."}
$n = 3$, $R = 1$일 때의 단면입니다. 점 $x$가 구면 위에 있으면 어느 각에서나 두 거리의 비가 $\lVert y \rVert$이고, 반사점에 크기 $1/\lVert y \rVert$을 준 항이 극의 항을 꼭 지웁니다. $x$를 안으로 옮기면 비가 달라져 $\mathfrak{G}_{B(0,1)}(x, y) < 0$이 됩니다. 회색 곡선은 바깥부터 $4\pi\mathfrak{G}_{B(0,1)}(x, y)$가 $-0.25$, $-0.5$, $-1$, $-2$, $-4$인 곳입니다.
:::

## 증명

:::idea
두 등식을 전개해 확인하면 (1)은 $w_y$의 세 조건을 식에서 읽는 일이 됩니다. (3)은 대칭성으로 $x$와 $y$의 자리를 바꾸고 기본해의 그래디언트를 두 번 쓰는 계산입니다.
:::

:::hint
$y^*$는 공의 안과 밖 가운데 어디에 있습니까? $x$의 함수로서 둘째 항이 조화인 곳은 어디입니까?
:::

:::proof
**두 등식.** $y \ne 0$이면 $\lVert x - y^* \rVert^2 = \lVert x \rVert^2 - \frac{2R^2}{\lVert y \rVert^2}\langle x, y \rangle + \frac{R^4}{\lVert y \rVert^2}$이고, 여기에 $\lVert y \rVert^2/R^2$을 곱하면 $\gamma_R(x, y)$이다. 둘째 등식은
$$
\begin{aligned}
&\gamma_R(x, y) - \lVert x - y \rVert^2 \\
&\ = R^2 + \frac{\lVert x \rVert^2\lVert y \rVert^2}{R^2} - \lVert x \rVert^2 - \lVert y \rVert^2
\end{aligned}
$$
이고 오른쪽을 인수분해한 것이다.

**(1).** $x \in C(0, R)$, $y \in B(0, R)$이라 하자. $\mathfrak{v}(\xi)$는 $\lVert \xi \rVert$만의 함수이므로 진술의 둘째 항은 $y = 0$일 때도 노름이 $\sqrt{\gamma_R(x, y)}$인 벡터에서의 $\mathfrak{v}$의 값이다. 이것을 $w(x)$라 하자. $y = 0$이면 $w$는 상수함수이다. $y \ne 0$이면 $\lVert y^* \rVert = R^2/\lVert y \rVert > R$이고, $w$는 $\mathbb{R}^n - \{0\}$ 위의 조화함수 $\mathfrak{v}$와 사상 $x$를 $\frac{\lVert y \rVert}{R}(x - y^*)$로 보내는 것의 합성이므로 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (3)의 (ii)에 의해 $\mathbb{R}^n - \{y^*\}$에서 조화이다. 이 집합은 $C(0, R)$를 포함한다. $\lVert x \rVert = R$이면 둘째 등식에 의해 $\gamma_R(x, y) = \lVert x - y \rVert^2$이므로 $w(x) = \mathfrak{v}(x - y)$이다. 공은 볼록하므로 바깥 공 조건을 만족하고, $w$는 유계 열린집합의 그린 함수의 정의의 $w_y$의 조건을 모두 만족하므로 그 (1)에 의해 $w = w_y$이다. 두 꼴의 식은 $\mathfrak{v}$의 정의를 넣은 것이다.

**(2).** $x, y \in B(0, R)$이면 둘째 등식에 의해 $\lVert x - y \rVert^2 < \gamma_R(x, y)$이고, $\mathfrak{v}$의 값은 노름이 커지면 커지므로 그린 함수는 음수이다. $\gamma_R$와 $\lVert x - y \rVert$는 $x$와 $y$를 바꾸어도 같으므로 대칭이다.

**(4).** $n = 2$, $R = 1$이면 $\gamma_1(x, y)$는 원판의 그린 함수의 $\beta_{x,y}$이고 식이 같다.

**(3).** $x \in B(0, R)$를 고정한다. $\gamma_R$가 대칭이므로 (1)의 식은 $y$의 함수로서
$$
\mathfrak{v}(y - x) - \mathfrak{v}\Bigl(\frac{\lVert x \rVert}{R}(y - x^*)\Bigr)
$$
이고($x = 0$이면 둘째 항은 상수이다), $x^*$는 $C(0, R)$ 밖에 있으므로 $C(0, R)$의 둘레에서 $x$를 뺀 곳에서 [[smooth-map-on-a-subset|매끄럽다]]. 기본해의 (1)에 의해 $\operatorname{grad}\mathfrak{v}(\xi) = \xi/(n\kappa_n\lVert \xi \rVert^n)$이다($\operatorname{grad}$는 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다). $x \ne 0$이고 $\lVert y \rVert = R$이면 $\frac{\lVert x \rVert}{R}(y - x^*)$의 노름은 $\lVert y - x \rVert$이므로, 둘째 항의 $y$에 대한 그래디언트는
$$
\begin{aligned}
&\frac{\lVert x \rVert^2}{R^2}\cdot\frac{y - x^*}{n\kappa_n\lVert y - x \rVert^n} \\
&\quad = \frac{\lVert x \rVert^2R^{-2}y - x}{n\kappa_n\lVert y - x \rVert^n}
\end{aligned}
$$
이다. $x = 0$일 때의 $0$도 이 식과 맞는다. 첫째 항의 그래디언트 $(y - x)/(n\kappa_n\lVert y - x \rVert^n)$에서 이것을 빼면 $x$가 지워지고 진술의 그래디언트가 남는다. $y/R$와 내적하면 $\langle y, y/R \rangle = R$이므로 법선 방향의 값을 얻는다.

**(5).** $\lVert y^* \rVert = R^2/a < R$이므로 $V$의 둘째 항은 $\lVert x \rVert \ge R$의 둘레에서 조화이고, $V$는 $y$ 밖에서 조화이며 $y$의 둘레에서 첫째 항과의 차가 조화이다. $\lVert x \rVert = R$이면 두 등식에서 $\frac{a}{R}\lVert x - y^* \rVert = \lVert x - y \rVert$이므로 $\frac{qR/a}{\lVert x - y^* \rVert} = \frac{q}{\lVert x - y \rVert}$이고 $V(x) = 0$이다. 무한대에서의 극한은 두 항이 모두 $0$으로 가는 것에서 나온다.

$V'$도 그런 함수라 하고 $D = V - V'$이라 하자. $D$는 $\{x : \lVert x \rVert \ge R\}$에서 연속이고 $\lVert x \rVert > R$에서 조화인 함수로 넓혀지며, $\lVert x \rVert = R$에서 $0$이고 무한대에서 $0$으로 간다. $\varepsilon > 0$이라 하자. $T$가 충분히 크면 $\lVert x \rVert = T$에서 $|D| \le \varepsilon$이므로, [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (3)을 $\{x : R \le \lVert x \rVert \le T\}$에 쓰면 거기서 $|D| \le \varepsilon$이다. $T$는 얼마든지 크게 잡을 수 있고 $\varepsilon$은 아무 양수이므로 $D = 0$이다.
:::

## 예시와 반례

:::example[반지름이 1인 공에서 극이 중심과 구면의 가운데일 때]
$n = 3$, $R = 1$, $y = (\frac{1}{2}, 0, 0)$이라 합시다. 반사점은 $y^* = (2, 0, 0)$이고 $\frac{\lVert y \rVert}{R}\lVert x - y^* \rVert = \frac{1}{2}\lVert x - y^* \rVert$이므로
$$
\begin{aligned}
\mathfrak{G}_{B(0,1)}(x, y) &= -\frac{1}{4\pi\lVert x - y \rVert} \\
&\quad + \frac{2}{4\pi\lVert x - y^* \rVert}
\end{aligned}
$$
입니다. 구면의 두 점에서 확인해 봅시다. $x = (1, 0, 0)$이면 거리가 $\frac{1}{2}$과 $1$이라 $-2 + 2 = 0$이고, $x = (-1, 0, 0)$이면 $\frac{3}{2}$과 $3$이라 $-\frac{2}{3} + \frac{2}{3} = 0$입니다. 중심 $x = 0$에서는 $\frac{1}{4\pi}(-2 + 1) = -\frac{1}{4\pi}$입니다. 대칭성에 의해 이것은 극이 중심일 때 $y$에서의 값이고, $\mathfrak{v}(y) - \mathfrak{v}(e_1) = -\frac{2}{4\pi} + \frac{1}{4\pi}$과 같습니다.
:::

:::example[중심의 온도]
$n = 3$이고 공 $B(0, R)$에서 $\operatorname{lap} u = f$, 구면에서 $u = 0$이라 합시다. $f$가 유계이고 연속미분가능하면 [[representation-by-green-functions|그린 함수로 적은 해]]의 (1)에 의해
$$
\begin{aligned}
&u(0) = -\frac{1}{4\pi} \\
&\ \cdot \int_{B(0, R)}\Bigl(\frac{1}{\lVert y \rVert} - \frac{1}{R}\Bigr)f(y)\,dy
\end{aligned}
$$
입니다. $f$가 상수 $M$이면 [[polar-coordinates-in-rn|ℝⁿ 의 극좌표 적분]]의 (3)에 의해
$$
\begin{aligned}
u(0) &= -M\int_0^R\Bigl(\frac{1}{r} - \frac{1}{R}\Bigr)r^2\,dr \\
&= -M\Bigl(\frac{R^2}{2} - \frac{R^2}{3}\Bigr) = -\frac{MR^2}{6}
\end{aligned}
$$
이고, 해 $\frac{M}{6}(\lVert x \rVert^2 - R^2)$의 중심에서의 값과 같습니다. 괄호 안의 무게는 중심에서 멀수록 작습니다. 벽 가까이에 놓은 난로는 중심에 거의 영향을 주지 못합니다.
:::

:::counterexample[크기를 고치지 않은 영상 전하]
반사점 $y^*$에 크기가 같고 부호가 반대인 자료를 놓기만 하면 구면에서 지워지지 않습니다. $n = 3$, $R = 1$, $y = (\frac{1}{2}, 0, 0)$이면 $\mathfrak{v}(x - y) - \mathfrak{v}(x - y^*)$의 값은 $x = (1, 0, 0)$에서 $-\frac{1}{4\pi}(2 - 1)$, $x = (-1, 0, 0)$에서 $-\frac{1}{4\pi}(\frac{2}{3} - \frac{1}{3})$입니다. $0$이 아닐 뿐만 아니라 상수도 아닙니다. $n = 2$이면 이 차는 구면에서 상수 $\frac{1}{2\pi}\ln\lVert y \rVert$이므로 상수 하나를 더 빼면 됩니다.
:::

## 확인 질문

:::check[접지한 반지름 $1$의 도체 공 밖, 중심에서 거리 $2$인 곳에 전하 $q$가 있습니다. 영상 전하의 크기와 자리, 두 전하 사이의 거리는 얼마입니까?]
크기는 $-q/2$, 자리는 중심에서 $q$ 쪽으로 거리 $\frac{1}{2}$인 점이고, 두 전하 사이의 거리는 $\frac{3}{2}$입니다. $q$가 공으로 다가가 거리가 $1$에 가까워지면 영상 전하의 크기는 $q$에, 자리는 구면에 가까워집니다.
:::

:::check[(1)에서 $y \to 0$일 때 반사점 $y^*$는 무한히 멀어지는데 둘째 항은 왜 $\mathfrak{v}(Re_1)$로 다가갑니까?]
$\frac{\lVert y \rVert}{R}\lVert x - y^* \rVert = \sqrt{\gamma_R(x, y)}$이고 $y \to 0$일 때 $\gamma_R(x, y) \to R^2$이기 때문입니다. 반사점이 멀어지는 것과 곱하는 수 $\lVert y \rVert/R$가 작아지는 것이 맞비깁니다.
:::
