---
title: 점힘이 만드는 스토크스 흐름
title_en: The Stokeslet
aliases: [스토크슬렛, 스토크스렛, 오센 텐서, 스토크스 방정식의 기본해, 점힘, Stokeslet, Oseen tensor, fundamental solution of the Stokes equations, point force]
kind: theorem
field: partial-differential-equations
msc: ["76D07", "35A08", "35Q35"]
level: grad
summary: 끈적한 유체의 한 점을 미는 힘이 만드는 느린 흐름을 식으로 적고, 흩어진 힘이 만드는 흐름을 그 겹침으로 구한다. 3차원에서는 속도가 거리에 반비례하여 줄고 멀리서 멈추는 해가 하나뿐이다. 평면에서는 속도가 로그로 커져서, 힘의 합이 영이 아니면 유계인 해가 없다.
requires: [incompressible-navier-stokes-equations, newtonian-fluid-model, vector-fields-and-forms, k-times-continuously-differentiable, smooth-map-on-a-subset, square-integrable-functions-on-an-open-set, integral-on-an-open-set, natural-logarithm, volume-of-the-n-ball, surface-integral-on-a-smooth-boundary, spherical-mean-in-rn, harmonic-function-in-rn, fundamental-solution-of-the-laplacian, newtonian-potential, newtonian-potential-of-bounded-data, newtonian-potential-at-infinity, weyl-lemma]
proof: full
sources:
  - ref: veysey-goldenfeld-simple-viscous-flows
    loc: "II장 B절 1, 원기둥의 경우 (pp.26–27)"
    checked: original
    note: "출처는 평면에서 대류항을 뺀 방정식의 흐름 함수에 r ln r 의 항이 있고 그것을 멀리서 고른 흐름과 맞출 수 없다고 적는다. 그 항이 이 항목의 평면의 점힘 흐름에 해당한다. 점힘의 식, 힘이 흩어진 경우, 유일성과 (5)의 증명은 이 사이트에서 썼다."
  - ref: ozanski-pooley-leray-review
    loc: "1.2절 (p.11)"
    checked: original
    note: "출처의 오센 핵은 시각에 따르는 스토크스 방정식의 것이다. 이 항목의 것은 시각에 따르지 않는 방정식의 것이고, 둘은 다른 함수이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 $2$나 $3$이고 $\mu > 0$은 점성계수이다. 이 항목에서 스토크스 방정식은 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 시각에 따르지 않는 것에 밀도를 곱한
$$
\begin{aligned}
-\mu\operatorname{lap} u + \operatorname{grad} P &= f, \\
\operatorname{div} u &= 0
\end{aligned}
$$
이다. $P$는 압력, $f$는 단위 부피에 주는 힘이다. 열린집합 위의 **해**는 [[k-times-continuously-differentiable|두 번 연속미분가능]]한 $u$와 연속미분가능한 $P$의 짝으로서 두 식을 모든 점에서 만족하는 것이다. 응력텐서 $T$는 [[newtonian-fluid-model|뉴턴 유체의 모형과 방정식의 유도]]의 것이고, $n\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]]의 $\kappa_n$에 $n$을 곱한 것으로 $2\kappa_2 = 2\pi$, $3\kappa_3 = 4\pi$이다. $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식]]의 것이고 벡터장의 $\operatorname{lap}$은 성분마다 계산한다. $\mathbb{R}^n$ 위의 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]이다. $\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$이고 $\log$는 [[natural-logarithm|자연로그]]이다.

$x \ne 0$과 $i, j \in \{1, \dots, n\}$에 대하여 $n = 3$이면
$$
E_{ij}(x) = \frac{1}{8\pi}\Bigl(\frac{\delta_{ij}}{|x|} + \frac{x_ix_j}{|x|^3}\Bigr),
$$
$n = 2$이면
$$
E_{ij}(x) = \frac{1}{4\pi}\Bigl(-\delta_{ij}\log|x| + \frac{x_ix_j}{|x|^2}\Bigr)
$$
로 두고, 두 경우에 모두 $q_j(x) = \dfrac{x_j}{n\kappa_n|x|^n}$로 둔다. $E(x)$는 성분이 $E_{ij}(x)$인 행렬이다. $F \in \mathbb{R}^n$일 때 $\frac{1}{\mu}E(x)F$를 원점에 준 힘 $F$의 **점힘 흐름**(Stokeslet)이라 한다.

다음이 성립한다.

1. (**점 밖에서의 해**) $u = \frac{1}{\mu}E(x)F$, $P = \sum_{j} q_j(x)F_j$는 $\mathbb{R}^n - \{0\}$에서 [[smooth-map-on-a-subset|매끄럽고]] $f = 0$인 해이다. 그 응력텐서는
   $$
   T_{ik}(x) = -\frac{x_ix_k\langle x, F \rangle}{\kappa_n|x|^{n+2}}
   $$
   이다.
2. (**힘의 크기**) (1)의 흐름에서 모든 $r > 0$마다, $\hat{n} = x/r$일 때 구면 $|x| = r$의 밖의 유체가 안에 주는 힘은
   $$
   \int_{\partial B(0, r)} T\hat{n}\,d\sigma = -F
   $$
   이다. 안에서 유체를 미는 힘이 $F$라는 뜻이다. 적분은 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]이다.
3. (**흩어진 힘**) $f$의 성분이 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 $C_c^\infty(\mathbb{R}^n)$에 들면
   $$
   \begin{aligned}
   u^f_i(x) &= \frac{1}{\mu}\sum_{j=1}^{n}\int_{\mathbb{R}^n - \{x\}} \\
   &\qquad E_{ij}(x - y)f_j(y)\,dy, \\
   P^f(x) &= \sum_{j=1}^{n}\int_{\mathbb{R}^n - \{x\}} \\
   &\qquad q_j(x - y)f_j(y)\,dy
   \end{aligned}
   $$
   는 정해지고 $\mathbb{R}^n$에서 매끄러우며 스토크스 방정식의 해이다. 또 $F = \int_{\mathbb{R}^n} f$라 하면 실수 $\varrho_0$, $C$가 있어 $|x| \ge \varrho_0$에서
   $$
   \begin{aligned}
   \Bigl|u^f(x) - \frac{1}{\mu}E(x)F\Bigr| &\le \frac{C}{|x|^{n-1}}, \\
   |P^f(x)| &\le \frac{C}{|x|^{n-1}}
   \end{aligned}
   $$
   이다.
4. (**천천히 커지는 해는 상수뿐이다**) $(u, P)$가 $f = 0$인 $\mathbb{R}^n$ 전체에서의 해이고, 실수 $A \ge 0$과 $0 \le s < 1$이 있어 $|u(x)| \le A(1 + |x|^s)$이면 $u$와 $P$는 상수이다. 따라서 $n = 3$이면, (3)의 $f$에 대한 해 가운데 $|x| \to \infty$에서 $u(x) \to 0$이고 $P(x) \to 0$인 것은 $(u^f, P^f)$ 하나뿐이다.
5. (**평면의 어긋남**) $n = 2$이고 $f$가 (3)과 같으며 $\int_{\mathbb{R}^2} f \ne 0$이면, $\mathbb{R}^2$ 전체에서의 해 $(u, P)$ 가운데 $u$가 유계인 것은 없다.
:::

:::english
Let $n$ be $2$ or $3$, and let $\mu > 0$ be the dynamic viscosity. In this entry the Stokes equations are the time-independent ones of the entry on the incompressible Navier–Stokes equations multiplied by the density: $-\mu\operatorname{lap} u + \operatorname{grad} P = f$, $\operatorname{div} u = 0$. Here $P$ is the pressure and $f$ the force per unit volume. A **solution** on an open set is a pair of a twice continuously differentiable $u$ and a continuously differentiable $P$ satisfying both equations at every point. The stress tensor $T$ is that of the entry on the Newtonian fluid model. The number $n\kappa_n$ is $n$ times the $\kappa_n$ of the entry on the volume of the $n$-ball, so $2\kappa_2 = 2\pi$ and $3\kappa_3 = 4\pi$. The operators $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$ are those of the entry on vector fields and forms, and $\operatorname{lap}$ of a vector field is taken componentwise. Integrals over $\mathbb{R}^n$ are integrals over open sets. We write $\delta_{ij}$ for $1$ if $i = j$ and $0$ otherwise, and $\log$ is the natural logarithm.

For $x \ne 0$ and $i, j \in \{1, \dots, n\}$ put $E_{ij}(x) = \frac{1}{8\pi}\bigl(\frac{\delta_{ij}}{|x|} + \frac{x_ix_j}{|x|^3}\bigr)$ if $n = 3$ and $E_{ij}(x) = \frac{1}{4\pi}\bigl(-\delta_{ij}\log|x| + \frac{x_ix_j}{|x|^2}\bigr)$ if $n = 2$, and in both cases $q_j(x) = \frac{x_j}{n\kappa_n|x|^n}$. Let $E(x)$ be the matrix with entries $E_{ij}(x)$. For $F \in \mathbb{R}^n$ the field $\frac{1}{\mu}E(x)F$ is called the **Stokeslet** of the force $F$ applied at the origin.

The following hold.

1. (Solution away from the point) The pair $u = \frac{1}{\mu}E(x)F$, $P = \sum_j q_j(x)F_j$ is smooth on $\mathbb{R}^n - \{0\}$ and is a solution there with $f = 0$. Its stress tensor is $T_{ik}(x) = -\frac{x_ix_k\langle x, F \rangle}{\kappa_n|x|^{n+2}}$.
2. (Size of the force) For the flow in (1) and every $r > 0$, with $\hat{n} = x/r$, the force exerted by the fluid outside the sphere $|x| = r$ on what is inside is $\int_{\partial B(0, r)} T\hat{n}\,d\sigma = -F$. This means that the force pushing the fluid from inside is $F$. The integral is an integral over a smooth boundary.
3. (Distributed force) If the components of $f$ are functions in $C_c^\infty(\mathbb{R}^n)$, then $u^f_i(x) = \frac{1}{\mu}\sum_{j=1}^{n}\int_{\mathbb{R}^n - \{x\}} E_{ij}(x - y)f_j(y)\,dy$ and $P^f(x) = \sum_{j=1}^{n}\int_{\mathbb{R}^n - \{x\}} q_j(x - y)f_j(y)\,dy$ are defined, are smooth on $\mathbb{R}^n$, and form a solution of the Stokes equations. Moreover, with $F = \int_{\mathbb{R}^n} f$ there are real numbers $\varrho_0$, $C$ such that $\bigl|u^f(x) - \frac{1}{\mu}E(x)F\bigr| \le \frac{C}{|x|^{n-1}}$ and $|P^f(x)| \le \frac{C}{|x|^{n-1}}$ for $|x| \ge \varrho_0$.
4. (Slowly growing solutions are constant) If $(u, P)$ is a solution on all of $\mathbb{R}^n$ with $f = 0$ and there are real numbers $A \ge 0$ and $0 \le s < 1$ with $|u(x)| \le A(1 + |x|^s)$, then $u$ and $P$ are constant. Hence for $n = 3$ the pair $(u^f, P^f)$ is the only solution for the $f$ of (3) with $u(x) \to 0$ and $P(x) \to 0$ as $|x| \to \infty$.
5. (The failure in the plane) If $n = 2$, $f$ is as in (3) and $\int_{\mathbb{R}^2} f \ne 0$, then no solution $(u, P)$ on all of $\mathbb{R}^2$ has bounded $u$.
:::

## 직관

꿀 속의 한 점을 손끝으로 민다고 합시다. 점성이 큰 느린 흐름에서는 유체의 관성을 잊어도 되므로, 준 힘은 쌓이지 않고 곧바로 주위로 전해집니다. 점을 둘러싼 어느 구면을 잡아도 그 면을 지나는 힘의 합은 준 힘과 같습니다. 3차원에서 구면의 넓이는 $r^2$에 비례하므로 응력은 $1/r^2$에 비례하고, 속도는 그것을 한 번 적분한 $1/r$에 비례합니다.

열이 퍼지는 문제라면 답은 모든 방향으로 같은 $\frac{1}{4\pi r}$일 것입니다. 유체는 부피가 변하지 않으므로 그럴 수 없습니다. 앞에 있는 유체는 밀려나고 뒤에 있는 유체는 따라와야 합니다. 둘째 항 $x_ix_j/|x|^3$이 이 일을 맡습니다. 그래서 힘의 방향으로 거리 $r$인 곳의 속도는 옆으로 거리 $r$인 곳의 속도의 두 배입니다.

$1/r$은 천천히 줄어드는 함수입니다. 느린 흐름에서는 한 알갱이의 움직임이 먼 곳의 알갱이까지 흔듭니다.

평면에서는 원의 둘레가 $r$에 비례하므로 응력은 $1/r$이고 속도는 로그입니다. 밀고 있는 힘이 있는 한 먼 곳이 멈춰 있을 수 없습니다. 이것이 [[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]가 평면에서 로그인 것과 같은 사정이고, 평면에서 물체를 지나는 느린 흐름이 어긋나는 까닭입니다.

## 증명

:::idea
라플라시안의 기본해 $\mathfrak{v}$로 $E_{ij} = -\frac12\delta_{ij}\mathfrak{v} + \frac12x_j\partial_i\mathfrak{v}$, $q_j = \partial_j\mathfrak{v}$라고 쓰면 모든 계산이 $\mathfrak{v}$의 조화성과 뉴턴 퍼텐셜의 성질로 끝난다.
:::

:::hint
함수 $h$에 대하여 $\operatorname{lap}(x_jh) = x_j\operatorname{lap} h + 2\partial_jh$이다.
:::

:::hint
(4)에서는 먼저 $P$가 조화함수임을 보인 뒤, $\partial_iP$를 큰 공에서 무게를 준 평균으로 적고 미분을 무게로 옮긴다.
:::

:::proof
$\mathfrak{v}$는 라플라시안의 기본해이다. $n = 3$이면 $\mathfrak{v}(x) = -\frac{1}{4\pi|x|}$, $n = 2$이면 $\mathfrak{v}(x) = \frac{1}{2\pi}\log|x|$이고, 그 항목의 (1)에 의해 원점 밖에서 매끄럽고 조화이며 $\partial_i\mathfrak{v}(x) = \frac{x_i}{n\kappa_n|x|^n}$이다. 따라서
$$
\begin{aligned}
E_{ij}(x) &= -\tfrac12\delta_{ij}\mathfrak{v}(x) \\
&\quad + \tfrac12x_j\partial_i\mathfrak{v}(x), \\
q_j(x) &= \partial_j\mathfrak{v}(x)
\end{aligned}
$$
이다.

**1의 증명.** 해의 조건과 $T$가 $F$에 대해 선형이므로 $F = e_j$이면 된다. 원점 밖에서
$$
\begin{aligned}
\sum_i \partial_iE_{ij} &= -\tfrac12\partial_j\mathfrak{v} + \tfrac12\partial_j\mathfrak{v} \\
&\quad + \tfrac12x_j\operatorname{lap}\mathfrak{v} = 0, \\
-\operatorname{lap} E_{ij} &= \tfrac12\delta_{ij}\operatorname{lap}\mathfrak{v} \\
&\quad - \tfrac12x_j\,\partial_i\operatorname{lap}\mathfrak{v} - \partial_j\partial_i\mathfrak{v} \\
&= -\partial_iq_j
\end{aligned}
$$
이므로 해이다. 또 $\partial_kE_{ij} = \frac12(-\delta_{ij}\partial_k\mathfrak{v} + \delta_{jk}\partial_i\mathfrak{v} + x_j\partial_k\partial_i\mathfrak{v})$이므로 $\partial_kE_{ij} + \partial_iE_{kj} = x_j\partial_i\partial_k\mathfrak{v}$이다. 기본해 항목의 (1)의 (iii)의 이계 편도함수를 넣으면
$$
\begin{aligned}
&T_{ik} = -q_j\delta_{ik} + x_j\partial_i\partial_k\mathfrak{v} \\
&\ = \frac{x_j}{n\kappa_n|x|^n}\Bigl(-\delta_{ik} + \delta_{ik} - \frac{nx_ix_k}{|x|^2}\Bigr)
\end{aligned}
$$
이고 이것이 적힌 식이다.

**2의 증명.** $|x| = r$에서 $T\hat{n}$의 $i$번째 성분은 $-\frac{x_i\langle x, F \rangle}{\kappa_nr^{n+1}}$이다. 구면의 점을 $r\omega$로 쓰면 매끄러운 경계 위의 적분의 (4)에 의해 적분은
$$
\begin{aligned}
&-n\kappa_nr^{n-1}\cdot\frac{r^2}{\kappa_nr^{n+1}}\sum_j \mathsf{m}(\omega_i\omega_j)F_j \\
&\quad = -F_i
\end{aligned}
$$
이다. [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)의 (ii)에 의해 $\mathsf{m}(\omega_i\omega_j)$가 $\frac{1}{n}\delta_{ij}$이기 때문이다.

**3의 증명.** $h \in C_c^\infty(\mathbb{R}^n)$의 [[newtonian-potential|뉴턴 퍼텐셜]] $\operatorname{New} h$는 그 항목의 (1), (2)에 의해 매끄럽고 $\operatorname{lap}\operatorname{New} h = h$, $\partial_i\operatorname{New} h = \operatorname{New}\partial_ih$이며, [[newtonian-potential-of-bounded-data|유계인 자료의 뉴턴 퍼텐셜]]의 (1)에 의해 $\partial_i\operatorname{New} h(x)$는 $\partial_i\mathfrak{v}(x - y)h(y)$의 적분이다. $(x_j - y_j)\partial_i\mathfrak{v}(x - y)f_j(y)$를 둘로 나누면, $(yf)_j(y) = y_jf_j(y)$로 쓸 때 적힌 적분은 정해지고
$$
\begin{aligned}
\mu u^f_i &= -\tfrac12\operatorname{New} f_i \\
&\quad + \tfrac12\sum_j\bigl(x_j\,\partial_i\operatorname{New} f_j \\
&\qquad - \partial_i\operatorname{New}(yf)_j\bigr), \\
P^f &= \sum_j \partial_j\operatorname{New} f_j
\end{aligned}
$$
이다. 모두 매끄럽다. 라플라시안은
$$
\begin{aligned}
&\mu\operatorname{lap} u^f_i \\
&\ = -\tfrac12f_i + \tfrac12\sum_j\bigl(x_j\partial_if_j \\
&\quad + 2\partial_j\partial_i\operatorname{New} f_j - \partial_i(x_jf_j)\bigr) \\
&\ = -f_i + \partial_iP^f
\end{aligned}
$$
이다. $\sum_j\partial_i(x_jf_j) = f_i + \sum_jx_j\partial_if_j$를 썼다. 발산은
$$
\begin{aligned}
\mu\operatorname{div} u^f &= -\tfrac12\sum_i\partial_i\operatorname{New} f_i \\
&\quad + \tfrac12\sum_j\bigl(\partial_j\operatorname{New} f_j \\
&\qquad + x_jf_j - x_jf_j\bigr) = 0
\end{aligned}
$$
이다.

$f$가 $|y| > \varrho$에서 $0$이라 하고($\varrho > 0$) $\varrho_0 = 2\varrho$라 하자. $E_{ij}$의 일계 편도함수는 $x$를 $cx$($c > 0$)로 바꾸면 $c^{1-n}$배가 되므로, 단위구면에서의 최댓값 $C_1$로 $|\partial_kE_{ij}(z)| \le C_1|z|^{1-n}$이다. $|x| \ge 2\varrho$, $|y| \le \varrho$이면 $x$와 $x - y$를 잇는 선분의 점은 길이가 $|x|/2$ 이상이므로 $|E_{ij}(x - y) - E_{ij}(x)| \le nC_1\varrho\,(|x|/2)^{1-n}$이다. 여기에 $|f_j(y)|$를 곱해 적분하고 더하면 첫째 어림이다. $|q_j(x - y)| \le \frac{1}{n\kappa_n}(|x|/2)^{1-n}$이므로 둘째 어림도 나온다.

**4의 증명.** $\varphi \in C_c^\infty(\mathbb{R}^n)$이면 부분적분으로
$$
\begin{aligned}
&\int P\operatorname{lap}\varphi = -\int \langle \operatorname{grad} P, \operatorname{grad}\varphi \rangle \\
&\ = -\mu\int \langle \operatorname{lap} u, \operatorname{grad}\varphi \rangle \\
&\ = -\mu\int \langle u, \operatorname{grad}\operatorname{lap}\varphi \rangle \\
&\ = \mu\int (\operatorname{div} u)\operatorname{lap}\varphi = 0
\end{aligned}
$$
이다. 큰 공마다 [[weyl-lemma|바일의 보조정리]]의 (3)의 (i)을 쓰면 $P$는 그 공에서 조화함수와 같은 $\mathbf{L}^2$의 원소를 주고, 둘이 연속이므로 같다. 따라서 $P$는 매끄러운 [[harmonic-function-in-rn|조화함수]]이고 $\partial_iP$도 그렇다. 그 항목의 (4)의 무게 $\varrho_\varepsilon(z) = \varepsilon^{-n}\varrho_1(z/\varepsilon)$으로, 모든 $x$와 $\varepsilon > 0$에서
$$
\begin{aligned}
&\partial_iP(x) = \int \partial_iP(y)\,\varrho_\varepsilon(x - y)\,dy \\
&\ = \mu\int \operatorname{lap} u_i(y)\,\varrho_\varepsilon(x - y)\,dy \\
&\ = \mu\int u_i(y)\,(\operatorname{lap}\varrho_\varepsilon)(x - y)\,dy
\end{aligned}
$$
이다. $\operatorname{lap}\varrho_\varepsilon(z) = \varepsilon^{-n-2}(\operatorname{lap}\varrho_1)(z/\varepsilon)$이고 $|x - y| \ge \varepsilon$이면 $0$이므로
$$
\begin{aligned}
|\partial_iP(x)| &\le \frac{\mu A}{\varepsilon^2}\bigl(1 + (|x| + \varepsilon)^s\bigr) \\
&\quad \cdot \int |\operatorname{lap}\varrho_1|
\end{aligned}
$$
이다. $s < 1$이므로 $\varepsilon \to \infty$에서 오른쪽은 $0$으로 간다. 따라서 $\operatorname{grad} P = 0$이고 $P$는 상수이다. 그러면 $\operatorname{lap} u_i = 0$이고, [[newtonian-potential-at-infinity|무한대에서의 뉴턴 퍼텐셜]]의 (4)에 의해 $u_i$는 차수가 $s$를 넘지 않는 다항식, 곧 상수이다.

$n = 3$일 때 (3)의 어림과 $|E_{ij}(x)| \le \frac{1}{4\pi|x|}$에 의해 $u^f$와 $P^f$는 $0$으로 간다. 그런 해가 또 있으면 둘의 차는 유계이고(먼 곳에서 $0$으로 가는 연속함수이므로) $f = 0$인 해이므로 상수이고, $0$으로 가므로 $0$이다.

**5의 증명.** $(u, P)$가 해이고 $|u|$가 유계라 하자. $n = 2$에서 $|E_{ij}(x)| \le \frac{1}{4\pi}(|\log|x|| + 1)$이므로 (3)에 의해 $|u^f(x)| \le A(1 + |x|^{1/2})$인 $A$가 있고, $u - u^f$도 그런 크기이다. (4)에 의해 $u - u^f$는 상수이므로 $u^f$도 유계이고, (3)에 의해 $|x| \ge \varrho_0$에서 $E(x)F$도 유계이다. 그런데 $F \ne 0$이면
$$
\begin{aligned}
&\langle F, E(x)F \rangle \\
&\ = \frac{1}{4\pi}\Bigl(-|F|^2\log|x| + \frac{\langle x, F \rangle^2}{|x|^2}\Bigr)
\end{aligned}
$$
이고 둘째 항은 $|F|^2$ 이하이므로 $|x| \to \infty$에서 $-\infty$로 간다. 모순이다.
:::

## 예시와 반례

:::example[앞과 옆]
$n = 3$이고 $F = |F|e_3$이면 힘의 방향에 있는 점 $(0, 0, r)$의 속도는 $\frac{|F|}{4\pi\mu r}e_3$이고 옆에 있는 점 $(r, 0, 0)$의 속도는 $\frac{|F|}{8\pi\mu r}e_3$입니다. 비스듬한 점 $(r, 0, r)$에서는 속도가 $\frac{|F|}{8\sqrt{2}\pi\mu r}\bigl(\frac12, 0, \frac32\bigr)$이어서 힘의 방향에서 바깥쪽으로 조금 벌어집니다.
:::

:::example[물속에서 가라앉는 작은 알갱이]
무게에서 부력을 뺀 힘이 $10^{-12}\ \mathrm{N}$인 알갱이가 물($\mu = 10^{-3}\ \mathrm{Pa\cdot s}$)에서 가라앉으면, 바로 아래로 $0.1\ \mathrm{mm}$ 떨어진 곳의 물은 $\frac{10^{-12}}{4\pi \cdot 10^{-3} \cdot 10^{-4}} \approx 8.0 \times 10^{-7}\ \mathrm{m/s}$로 내려갑니다. 거리가 열 배가 되어도 속도는 십분의 일로만 줄어듭니다. 그래서 여럿이 모여 가라앉는 알갱이들은 서로의 흐름을 타고 혼자일 때보다 빨리 가라앉습니다.
:::

:::example[서로 반대인 두 힘]
힘의 합이 $0$인 $f$에서는 (3)에 의해 $n = 3$일 때 속도가 $1/|x|^2$의 빠르기로 줄어듭니다. 물속의 세균은 꼬리로 물을 뒤로 밀고 몸통으로 물을 앞으로 끄므로 물에 주는 힘의 합이 거의 $0$입니다. 이런 헤엄이 만드는 흐름은 가라앉는 알갱이가 만드는 것보다 빨리 사라집니다.
:::

:::counterexample[압력을 잊은 답]
스토크스 방정식에서 압력을 빼고 $-\mu\operatorname{lap} u = f$만 풀면 점힘의 답은 $\frac{F}{4\pi\mu|x|}$입니다. 그런데 이것의 발산은 $-\frac{\langle x, F \rangle}{4\pi\mu|x|^3}$이고 $0$이 아닙니다. 힘의 앞쪽에 유체가 쌓이고 뒤쪽이 비게 됩니다. 압력은 이것을 막으려고 생깁니다.
:::

:::counterexample[점힘 흐름의 자리에 상수를 더한 것]
$n = 2$에서 $E_{ij}$에 $c\,\delta_{ij}$를 더한 것도 (1), (2)를 만족합니다. 로그의 단위를 바꾸면 이런 상수가 생기므로, 평면에서는 "점힘이 만드는 속도"의 값에 정해진 뜻이 없고 두 점의 속도의 차이에만 뜻이 있습니다. 3차원에서는 먼 곳에서 멈춘다는 조건이 이 상수를 정합니다.
:::

## 확인 질문

:::check[원점을 $e_1$의 방향으로 밀 때 점 $x$의 속도의 $e_2$ 성분과, $e_2$의 방향으로 같은 크기로 밀 때 $x$의 속도의 $e_1$ 성분은 어떤 관계인가?]
같습니다. 앞의 것은 $E_{21}(x)/\mu$, 뒤의 것은 $E_{12}(x)/\mu$이고 $E(x)$는 대칭행렬입니다.
:::

:::check[(2)의 적분이 $r$에 따르지 않는 것을 계산 없이 설명할 수 있는가?]
$f = 0$인 곳에서 응력텐서의 발산이 $0$이므로, 두 구면 사이의 껍질에 들어오는 힘과 나가는 힘이 같습니다. 껍질 안의 유체는 관성을 잊은 흐름에서 힘의 합이 $0$이어야 하기 때문입니다.
:::
