---
title: 영역의 열핵과 열 자취
title_en: The Dirichlet Heat Kernel and the Heat Trace of a Domain
aliases: [디리클레 열핵, 영역의 열핵, 열 자취, 열핵의 영역 단조성, Dirichlet heat kernel, heat trace, domain monotonicity of the heat kernel]
kind: theorem
field: partial-differential-equations
msc: ["35K08", "35K20", "35P05"]
level: grad
summary: "경계를 온도 0으로 묶은 유계 영역에서 한 점에 놓은 열이 퍼지는 모습을 적는 함수가 영역의 열핵이다. 고유함수의 급수로 주어지고 모든 처음 온도의 해를 적분으로 준다. 0 이상이고 전체 공간의 열핵을 넘지 않으며, 대각선에서 적분하면 고윳값만으로 정해지는 열 자취가 나온다."
requires: [euclidean-metric-on-rn, open-set-in-metric-space, interior-and-closure, boundary, heat-equation-in-n-variables, heat-kernel-on-rn, initial-value-problem-on-rn, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, integral-on-an-open-set, mollification-in-l2, orthonormal-basis-of-a-hilbert-space, dirichlet-eigenvalues-of-a-bounded-open-set, boundary-continuity-by-barriers, bounds-for-dirichlet-eigenfunctions, dirichlet-heat-problem-on-a-domain, maximum-principle-for-parabolic-equations, interior-regularity-for-the-heat-equation, weierstrass-m-test, separation-on-boxes-discs-and-balls]
proof: full
sources:
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 11, Theorem 11.1 과 그 뒤의 언급 (p.63)"
    checked: original
    note: "출처는 고윳값의 커지는 빠르기를 짧은 시간의 열핵으로도 증명할 수 있다고 적고 다른 문헌을 가리킨다. 예시 '열 자취로 고윳값의 개수를 어림한다'는 Theorem 11.1 과 같은 물음을 부등식으로 다룬다. 진술의 틀은 디리클레 열핵에 관한 표준적인 것이고, 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이며 $\partial\Omega$의 모든 점에서 [[boundary-continuity-by-barriers|바깥 공 조건]]을 만족한다. 연결이 아니어도 된다. 디리클레 고윳값 $(\lambda_k)$, $\mathbf{L}^2(\Omega)$의 정규직교 기저 $(e_k)$, $J_\Omega U_k = e_k$인 매끄러운 $U_k$는 [[bounds-for-dirichlet-eigenfunctions|디리클레 고유함수의 크기와 경계]]의 것이고, $\partial\Omega$에서 $U_k = 0$으로 둔다. $\overline{\Omega}$와 $\partial\Omega$는 [[interior-and-closure|폐포]]와 [[boundary|경계]], 열방정식의 해는 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]], 매끄럽다는 것은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다. 전체 공간의 열핵 $\mathsf{K}^n_{4\pi t}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]], 열흐름은 [[dirichlet-heat-problem-on-a-domain|유계 영역의 디리클레 문제]]의 것이다. $\operatorname{vol}(\Omega) = \int_\Omega1$이고 적분은 [[integral-on-an-open-set|열린집합 위의 적분]]이다.

**영역의 열핵.** $x, y \in \overline{\Omega}$, $t > 0$에서
$$
p_\Omega(x, y, t) = \sum_{k=1}^{\infty} e^{-\lambda_kt}\,U_k(x)\,U_k(y)
$$
로 두고 $p_\Omega$를 $\Omega$의 **디리클레 열핵**(Dirichlet heat kernel)이라 한다.

다음이 성립한다. $s, t > 0$이다.

1. (**수렴**) 급수는 모든 $\tau > 0$에서 $\overline{\Omega} \times \overline{\Omega} \times [\tau, \infty)$ 위에서 절대수렴하고 고르게 수렴한다. $p_\Omega$는 연속이고 $p_\Omega(x, y, t) = p_\Omega(y, x, t)$이며, $x$나 $y$가 $\partial\Omega$의 점이면 $0$이다. $y \in \overline{\Omega}$를 고정하면 $(x, t)$의 함수로 $\Omega \times (0, \infty)$에서 매끄러운 열방정식의 해이다. $p_\Omega$는 $(e_k)$를 어떻게 잡아도 같다.
2. (**해의 식**) $h \in \mathbf{L}^2(\Omega)$의 열흐름을 $u$라 하면 $x \in \Omega$에서 $u(x, t) = \langle h, J_\Omega p_\Omega(x, \cdot, t) \rangle$이다. $f \in \mathcal{R}^2(\Omega)$이고 $h = J_\Omega f$이면
   $$
   u(x, t) = \int_\Omega p_\Omega(x, y, t)f(y)\,dy
   $$
   이다.
3. (**반군의 식**) $x, y \in \overline{\Omega}$이면
   $$
   \begin{aligned}
   &p_\Omega(x, y, s + t) \\
   &\quad = \int_\Omega p_\Omega(x, z, s)\,p_\Omega(z, y, t)\,dz
   \end{aligned}
   $$
   이다.
4. (**크기와 단조성**) $x, y \in \overline{\Omega}$이면
   $$
   0 \le p_\Omega(x, y, t) \le \mathsf{K}^n_{4\pi t}(x - y)
   $$
   이고 $\int_\Omega p_\Omega(x, y, t)\,dy \le 1$이다. $\Omega'$도 유계 열린집합이고 경계의 모든 점에서 바깥 공 조건을 만족하며 $\Omega \subseteq \Omega'$이면, $x, y \in \overline{\Omega}$에서 $p_\Omega(x, y, t) \le p_{\Omega'}(x, y, t)$이다.
5. (**열 자취**) $\sum_{k=1}^{\infty} e^{-\lambda_kt}$을 $\Omega$의 **열 자취**(heat trace)라 한다. 유한하고
   $$
   \begin{aligned}
   \sum_{k=1}^{\infty} e^{-\lambda_kt} &= \int_\Omega p_\Omega(x, x, t)\,dx \\
   &\le \frac{\operatorname{vol}(\Omega)}{(4\pi t)^{n/2}}
   \end{aligned}
   $$
   이다.
:::

:::english
Let $n$ be a natural number and $\Omega$ a nonempty bounded open subset of $\mathbb{R}^n$ satisfying the exterior ball condition at every boundary point, not necessarily connected. Let $(\lambda_k)$, $(e_k)$, $(U_k)$ be the Dirichlet eigenvalues, an orthonormal basis of eigenvectors and the smooth functions with $J_\Omega U_k = e_k$, extended by $0$ to $\partial\Omega$. Let $\mathsf{K}^n_{4\pi t}$ be the heat kernel of $\mathbb{R}^n$.

For $x, y \in \overline{\Omega}$ and $t > 0$ put $p_\Omega(x, y, t) = \sum_k e^{-\lambda_kt}U_k(x)U_k(y)$; $p_\Omega$ is the **Dirichlet heat kernel** of $\Omega$. Let $s, t > 0$.

1. (**Convergence**) The series converges absolutely and uniformly on $\overline{\Omega} \times \overline{\Omega} \times [\tau, \infty)$ for every $\tau > 0$. The function $p_\Omega$ is continuous and symmetric in $x$, $y$, and vanishes when $x$ or $y$ lies on $\partial\Omega$. For fixed $y \in \overline{\Omega}$ it is a smooth solution of the heat equation in $(x, t) \in \Omega \times (0, \infty)$. It does not depend on the choice of $(e_k)$.
2. (**Solution formula**) If $u$ is the heat flow of $h \in \mathbf{L}^2(\Omega)$, then $u(x, t) = \langle h, J_\Omega p_\Omega(x, \cdot, t) \rangle$ for $x \in \Omega$. If $h = J_\Omega f$ with $f \in \mathcal{R}^2(\Omega)$, then $u(x, t) = \int_\Omega p_\Omega(x, y, t)f(y)\,dy$.
3. (**Semigroup identity**) $p_\Omega(x, y, s + t) = \int_\Omega p_\Omega(x, z, s)p_\Omega(z, y, t)\,dz$.
4. (**Size and monotonicity**) $0 \le p_\Omega(x, y, t) \le \mathsf{K}^n_{4\pi t}(x - y)$ and $\int_\Omega p_\Omega(x, y, t)\,dy \le 1$. If $\Omega'$ is another bounded open set satisfying the exterior ball condition at every boundary point and $\Omega \subseteq \Omega'$, then $p_\Omega \le p_{\Omega'}$ on $\overline{\Omega} \times \overline{\Omega} \times (0, \infty)$.
5. (**Heat trace**) The **heat trace** $\sum_k e^{-\lambda_kt}$ of $\Omega$ is finite, and $\sum_k e^{-\lambda_kt} = \int_\Omega p_\Omega(x, x, t)\,dx \le (4\pi t)^{-n/2}\operatorname{vol}(\Omega)$.
:::

## 직관

$p_\Omega(x, y, t)$는 시각 $0$에 점 $y$에 열 $1$을 놓았을 때 시각 $t$에 점 $x$에서 재는 온도입니다. 전체 공간에서는 종 모양의 $\mathsf{K}^n_{4\pi t}(x - y)$이지만, 경계가 온도 $0$으로 열을 빨아들이면 그보다 낮을 수밖에 없습니다. 영역이 넓으면 경계가 멀어 덜 빼앗깁니다. (4)가 이것입니다. 전체 열이 $1$ 이하인 것도 경계로 빠져나간 만큼 모자라기 때문입니다.

대칭이라는 것은 뜻밖의 말을 합니다. 방 한쪽 $y$에 놓은 난로가 $x$를 데우는 정도는, 난로를 $x$에 놓았을 때 $y$가 데워지는 정도와 똑같습니다. 영역이 아무리 삐뚤어져도 그렇습니다.

열 자취는 행렬의 대각합과 같은 것입니다. 행렬 $e^{-tA}$의 대각합은 고윳값 $e^{-t\lambda_k}$의 합이면서 대각 성분의 합입니다. 여기서는 대각 성분의 합이 $p_\Omega(x, x, t)$의 적분입니다. 왼쪽은 고윳값만, 오른쪽은 영역의 모양만 보고 있으므로, 이 등식은 고윳값에서 영역의 정보를 읽는 통로가 됩니다.

## 증명

:::idea
(1)–(3)과 (5)의 등식은 급수의 고른 수렴과 직교성이다. (4)는 처음 온도가 $0$ 이상인 시험함수일 때 두 해를 최대 원리로 견준 뒤, 그 시험함수를 한 점으로 모은다.
:::

:::hint
$|U_k(x)U_k(y)|$는 $\lambda_k$의 몇 제곱으로 눌리는가?
:::

:::hint
$f \ge 0$이 $\Omega$의 시험함수이면, $f$의 열흐름과 $\mathbb{R}^n$에서의 열핵 적분은 $\partial\Omega$에서 어느 쪽이 큰가?
:::

:::hint
연속함수 $q$가 $0$ 이상인 모든 시험함수 $f$에서 $\int qf \ge 0$이면 $q \ge 0$이다.
:::

:::proof
**(1).** 고유함수의 크기 항목의 (1)에 의해 $t \ge \tau$에서
$$
\begin{aligned}
&|e^{-\lambda_kt}U_k(x)U_k(y)| \\
&\quad \le C_n^2\lambda_k^{n/2}e^{-\lambda_k\tau}
\end{aligned}
$$
이고, 그 항목의 (4)에 의해 오른쪽의 합은 유한하다. [[weierstrass-m-test|바이어슈트라스 M 판정법]]에 의해 급수는 절대수렴하고 고르게 수렴한다. 각 항이 연속이므로 $p_\Omega$도 연속이고, 대칭과 경계에서의 값은 항마다 분명하다. $y$를 고정하면 각 항은 $(x, t)$에 대해 열방정식의 해이므로 [[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (2)에 의해 합도 매끄러운 해이다. 기저에 따르지 않는다는 것은 (2) 뒤에 보인다.

**(2).** $x \in \overline{\Omega}$와 $t > 0$을 고정하면 $y$에 대한 급수는 $\overline{\Omega}$에서 고르게 수렴하므로 $\mathbf{L}^2(\Omega)$에서
$$
J_\Omega p_\Omega(x, \cdot, t) = \sum_{k=1}^{\infty} e^{-\lambda_kt}U_k(x)\,e_k
$$
이다. $h$와 내적하면 $\sum_ke^{-\lambda_kt}\langle h, e_k \rangle U_k(x)$이고, $x \in \Omega$일 때 이것은 디리클레 문제 항목의 (5)의 $u(x, t)$이다. $h = J_\Omega f$이면 내적은 적분이다.

이제 $(e_k)$ 대신 다른 기저로 만든 핵을 $p'$이라 하자. 열흐름은 기저에 따르지 않으므로 $x \in \Omega$이면 모든 $h$에서 두 내적이 같고 $J_\Omega p_\Omega(x, \cdot, t) = J_\Omega p'(x, \cdot, t)$이다. 둘은 $y$에 대해 연속이므로 $\Omega$에서 같고, 연속이므로 $\overline{\Omega}$의 점에서도 같다.

**(3).** (2)의 첫 식과 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (2)에 의해 오른쪽은
$$
\begin{aligned}
&\langle J_\Omega p_\Omega(x, \cdot, s), J_\Omega p_\Omega(y, \cdot, t) \rangle \\
&\quad = \sum_{k=1}^{\infty} e^{-\lambda_ks}U_k(x)\,e^{-\lambda_kt}U_k(y)
\end{aligned}
$$
이다.

**(4).** 먼저 연속함수 $q : \Omega \to \mathbb{R}$가 $0$ 이상인 모든 $f \in C_c^\infty(\Omega)$에서 $\int_\Omega qf \ge 0$이면 $q \ge 0$이다. $y \in \Omega$에서 $f(z) = \varrho_\varepsilon(y - z)$로 두고 $\varepsilon \to 0$으로 보내면 $\int_\Omega qf \to q(y)$이기 때문이다([[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (4)의 (i)).

$f \in C_c^\infty(\Omega)$가 $0$ 이상이라 하고 $u$를 $f$의 열흐름이라 하자. 디리클레 문제 항목의 (3)에 의해 $u \ge 0$이다. $f$를 $0$으로 늘인 함수의 열핵 적분을 $v$라 하면, [[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (1), (2), (4)에 의해 $v$는 $\mathbb{R}^n \times [0, \infty)$에서 연속이고 $t > 0$에서 해이며 $v \ge 0$이고 $v(x, 0) = f(x)$이다. $\overline{\Omega} \times [0, T]$의 포물 경계에서 $u \le v$이므로 [[maximum-principle-for-parabolic-equations|포물형 방정식의 약한 최대 원리]]의 (3)에 의해 $u \le v$이다. (2)를 쓰면 $x \in \Omega$, $t > 0$에서
$$
\begin{aligned}
0 &\le \int_\Omega p_\Omega(x, y, t)f(y)\,dy \\
&\le \int_\Omega \mathsf{K}^n_{4\pi t}(x - y)f(y)\,dy
\end{aligned}
$$
이다. 앞의 사실을 $q = p_\Omega(x, \cdot, t)$와 $q = \mathsf{K}^n_{4\pi t}(x - \cdot) - p_\Omega(x, \cdot, t)$에 쓰면 $x, y \in \Omega$에서 부등식이 나오고, 연속이므로 $\overline{\Omega}$에서도 성립한다. ℝⁿ 의 열핵의 (3)에 의해 $\int_\Omega p_\Omega(x, y, t)\,dy \le \int_{\mathbb{R}^n}\mathsf{K}^n_{4\pi t} = 1$이다.

$\Omega \subseteq \Omega'$이면 같은 $f$를 $0$으로 늘여 $\Omega'$에서의 열흐름을 $u'$이라 하자. $u' \ge 0$이므로 $\overline{\Omega} \times [0, T]$의 포물 경계에서 $u \le u'$이고, 비교 원리에 의해 $u \le u'$이다. 같은 방법으로 $p_\Omega \le p_{\Omega'}$을 얻는다.

**(5).** (1)의 고른 수렴을 $y = x$에 쓰고 유계집합 $\Omega$에서 항마다 적분하면 $\int_\Omega U_k^2 = 1$이므로 등식이 나온다. 부등식은 (4)에서 $\mathsf{K}^n_{4\pi t}(0) = (4\pi t)^{-n/2}$을 쓴 것이다.
:::

## 예시와 반례

:::example[구간과 상자]
$\Omega = (0, \ell)$이면
$$
\begin{aligned}
&p_\Omega(x, y, t) = \frac{2}{\ell}\sum_{k=1}^{\infty} e^{-k^2\pi^2t/\ell^2} \\
&\qquad \cdot \sin\frac{k\pi x}{\ell}\sin\frac{k\pi y}{\ell}
\end{aligned}
$$
입니다. $\ell = 1$이고 $x = y = \frac{1}{2}$일 때 전체 공간의 열핵과 견주면 다음과 같습니다.

| $t$ | $p_\Omega$ | $\mathsf{K}_{4\pi t}(0)$ |
|---|---|---|
| $0.02$ | $1.99470$ | $1.99471$ |
| $0.05$ | $1.24457$ | $1.26157$ |
| $0.1$ | $0.74569$ | $0.89206$ |

시각이 짧을 때는 가운데의 열이 경계를 알지 못합니다. 상자에서는 고유함수가 좌표마다의 곱이므로 핵도 구간의 핵의 곱이고, 열 자취도 구간의 열 자취의 곱입니다.
:::

:::example[열 자취로 고윳값의 개수를 어림한다]
$\lambda_k \le \Lambda$인 $k$의 개수를 $N$이라 합시다. (5)에서 $t = 1/\Lambda$로 두면 그 $N$개의 항이 저마다 $e^{-1}$ 이상이므로
$$
N \le \frac{e\operatorname{vol}(\Omega)}{(4\pi)^{n/2}}\,\Lambda^{n/2}
$$
입니다. 정사각형 $(0, 1)^2$에서 $\Lambda = 50$이면 고윳값은 $2\pi^2$과 두 번 나오는 $5\pi^2 = 49.3$이므로 $N = 3$이고, 오른쪽은 $50e/(4\pi) = 10.8$입니다. 좋은 값은 아니지만 영역의 부피만 알면 됩니다.
:::

:::counterexample[떨어진 두 조각 사이에서는 0 이다]
$\Omega$가 떨어진 두 공의 합집합이고 $x$와 $y$가 서로 다른 공에 있으면 $p_\Omega(x, y, t) = 0$입니다. $y$가 있는 공에 받침을 둔 처음 온도는 다른 공을 전혀 데우지 못하기 때문입니다. 전체 공간의 열핵은 어디서나 양수이므로 (4)의 부등식은 여기서 아주 헐겁습니다. 그래서 (4)에서 왼쪽 부등식을 연결을 가정하지 않고 $0 < p_\Omega$로 바꿀 수는 없습니다.
:::

## 확인 질문

:::check[∫_Ω p_Ω(x, y, t) dy 는 어떤 문제의 해인가요?]
(2)에 $f = 1$을 넣은 것이므로 처음 온도가 고르게 $1$인 물체의 시각 $t$, 점 $x$에서의 온도입니다. $1$ 이하라는 것은 이 온도가 처음보다 높아지지 않는다는 말입니다. [[separation-on-boxes-discs-and-balls|상자·원판·공의 변수분리]]의 (5)는 공의 가운데에서 이 값을 계산한 것입니다.
:::

:::check[(3)을 x = y, s = t 로 쓰면 무엇을 알 수 있나요?]
$p_\Omega(x, x, 2t) = \int_\Omega p_\Omega(x, z, t)^2\,dz$입니다. 대각선의 값은 언제나 $0$ 이상이고, 코시–슈바르츠 부등식을 (3)에 쓰면 $p_\Omega(x, y, 2t)^2 \le p_\Omega(x, x, 2t)\,p_\Omega(y, y, 2t)$도 나옵니다. 가장 뜨거운 곳을 어림할 때는 대각선만 보면 됩니다.
:::
