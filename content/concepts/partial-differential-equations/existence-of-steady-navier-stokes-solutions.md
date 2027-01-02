---
title: 정상해의 존재
title_en: Existence of Steady Navier–Stokes Solutions
aliases: [정상 나비에–스토크스 방정식의 약한 해, 갈레르킨 방법과 브라우어 정리, steady Navier–Stokes equations, existence of stationary solutions]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D05", "35D30"]
level: grad
summary: "벽에서 멈추는 정상 흐름의 나비에–스토크스 방정식이 힘의 크기에 상관없이 약한 해를 갖는다는 것을 증명한다. 유한 개의 고유함수로 줄인 방정식을 브라우어 정리로 풀고, 비선형항이 에너지를 만들지 않는다는 것에서 얻은 어림으로 극한을 잡는다. 압력과 해의 집합의 콤팩트성, 고전적인 해와의 관계도 다룬다."
requires:
  - solenoidal-spaces
  - trilinear-form-of-navier-stokes
  - divergence-and-the-inf-sup-condition
  - weak-solution-of-the-stokes-problem
  - incompressible-navier-stokes-equations
  - brouwer-applications
  - extreme-value-theorem-for-compact-spaces
  - weakly-convergent-subsequence
  - pressure-from-a-vanishing-functional
  - weak-convergence-in-a-hilbert-space
  - ladyzhenskaya-and-sobolev-inequalities
proof: full
sources:
  - ref: schoeffel-fluid-mechanics
    loc: "§12 의 정상 나비에–스토크스 방정식 (p.50)"
    checked: original
    note: "출처는 정상 흐름의 방정식을 적고 레이놀즈 수가 작은 경우로 넘어간다. 이 항목은 그 방정식을 약한 꼴로 적어 해가 있다는 것을 다룬다. 증명은 이 사이트에서 썼다."
  - ref: ozanski-pooley-leray-review
    loc: "3.1절, 정리 3.4 의 증명의 식 (3.7) (p.26)"
    checked: original
    note: "출처는 전체 공간의 시간에 따르는 해에서 비선형항이 에너지에 이바지하지 않는다는 것을 보인다. 이 항목의 어림에서 쓰는 것이 같은 성질이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \in \{2, 3\}$이고 $\nu > 0$이다. 두 틀 (D), (P)와 $(\mathcal{V}, V, H)$, $\lambda_k$, $e_k$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 것이고, $b$와 $N$은 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 것이다. $\ell : V \to \mathbb{R}$는 유계인 선형함수이고
$$
\begin{aligned}
\lVert \ell \rVert_* = \sup\{&|\ell(v)| : v \in V, \\
&\lVert \mathsf{D}v \rVert \le 1\}
\end{aligned}
$$
이다.

**정상 약한 해.** 모든 $v \in V$에서
$$
\nu\langle \mathsf{D}u, \mathsf{D}v \rangle + b(u, u, v) = \ell(v)
$$
인 $u \in V$를 힘이 $\ell$인 **정상 나비에–스토크스 방정식의 약한 해**(weak solution of the steady Navier–Stokes equations)라 하고, 줄여서 정상 약한 해라 한다. 다음이 성립한다.

1. (존재와 어림) 정상 약한 해가 있다. 정상 약한 해 $u$는 모두
   $$
   \nu\lVert \mathsf{D}u \rVert^2 = \ell(u), \quad \lVert \mathsf{D}u \rVert \le \frac{\lVert \ell \rVert_*}{\nu}
   $$
   를 만족한다. $\lVert \ell \rVert_*$가 작다는 가정은 없고, 하나뿐이라는 것은 주장하지 않는다.
2. (압력) (D)에서 $\Omega$가 [[divergence-and-the-inf-sup-condition|사슬 영역]]이고 $C$가 그 상수이며, $f$, $F$, $d$와 $\ell(v) = \langle f, v \rangle - \langle F, \mathsf{D}v \rangle$가 [[weak-solution-of-the-stokes-problem|스토크스 문제의 약한 해]]의 (3)과 같다고 하자. $u$가 정상 약한 해이면, 모든 $v \in \mathbf{H}^1_0(\Omega)^n$에서
   $$
   \begin{aligned}
   &\nu\langle \mathsf{D}u, \mathsf{D}v \rangle + b(u, u, v) \\
   &\quad - \langle p, \operatorname{div} v \rangle = \ell(v)
   \end{aligned}
   $$
   인 $p \in \mathbf{L}^2_0(\Omega)$가 정확히 하나 있고
   $$
   \begin{aligned}
   \lVert p \rVert &\le 2C\Bigl(\frac{d}{\pi}\lVert f \rVert + \lVert F \rVert\Bigr) \\
   &\quad + C\,N(u)^2
   \end{aligned}
   $$
   이다.
3. (해의 집합의 콤팩트성) $(\ell_m)$이 $V$의 유계인 선형함수의 열이고 $\lVert \ell_m - \ell \rVert_*$가 $0$으로 수렴하며, $u_m$이 힘이 $\ell_m$인 정상 약한 해라 하자. 그러면 $(u_m)$은 힘이 $\ell$인 정상 약한 해로 $V$에서 수렴하는 부분수열을 갖는다. 특히 모든 $\ell_m = \ell$이어도 된다.
4. (고전적인 해) 스토크스 문제의 약한 해의 (5)의 가정에서 방정식만
   $$
   \begin{gathered}
   -\nu\operatorname{lap} u + (u \cdot \nabla)u \\
   {} + \operatorname{grad} p = f
   \end{gathered}
   $$
   로 바꾸면, $J_\Omega u$는 힘이 $\langle J_\Omega f, v \rangle$인 정상 약한 해이다. $(u \cdot \nabla)u$는 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 기호이다.
:::

:::english
Let $n \in \{2, 3\}$ and $\nu > 0$. The frames (D) and (P), $(\mathcal{V}, V, H)$, $\lambda_k$, $e_k$ are those of the item on the spaces $H$ and $V$, and $b$, $N$ those of the item on the trilinear form. Let $\ell : V \to \mathbb{R}$ be a bounded linear function with norm $\lVert \ell \rVert_*$ with respect to $\lVert \mathsf{D}v \rVert$. A weak solution of the steady Navier–Stokes equations with force $\ell$ is $u \in V$ with $\nu\langle \mathsf{D}u, \mathsf{D}v \rangle + b(u, u, v) = \ell(v)$ for all $v \in V$.

1. (Existence and bound) There is a steady weak solution. Every steady weak solution satisfies $\nu\lVert \mathsf{D}u \rVert^2 = \ell(u)$ and $\lVert \mathsf{D}u \rVert \le \lVert \ell \rVert_*/\nu$. No smallness is assumed and uniqueness is not claimed.
2. (Pressure) In (D) let $\Omega$ be a chain domain with constant $C$, and let $f$, $F$, $d$ and $\ell(v) = \langle f, v \rangle - \langle F, \mathsf{D}v \rangle$ be as in (3) of the item on weak solutions of the Stokes problem. For every steady weak solution $u$ there is exactly one $p \in \mathbf{L}^2_0(\Omega)$ with $\nu\langle \mathsf{D}u, \mathsf{D}v \rangle + b(u, u, v) - \langle p, \operatorname{div} v \rangle = \ell(v)$ for all $v \in \mathbf{H}^1_0(\Omega)^n$, and $\lVert p \rVert \le 2C(\frac{d}{\pi}\lVert f \rVert + \lVert F \rVert) + C\,N(u)^2$.
3. (Compactness of the set of solutions) If $\lVert \ell_m - \ell \rVert_* \to 0$ and $u_m$ is a steady weak solution with force $\ell_m$, then a subsequence of $(u_m)$ converges in $V$ to a steady weak solution with force $\ell$.
4. (Classical solutions) Under the hypotheses of (5) of the item on the Stokes problem, with the equation replaced by $-\nu\operatorname{lap} u + (u \cdot \nabla)u + \operatorname{grad} p = f$, the element $J_\Omega u$ is a steady weak solution with force $\langle J_\Omega f, v \rangle$.
:::

## 직관

비선형항이 있으면 리스 표현 정리를 쓸 수 없습니다. 그 대신 방정식을 유한 개의 수의 방정식으로 줄여서 풀고, 수의 개수를 늘리며 극한을 잡습니다. 이것이 갈레르킨 방법입니다.

두 가지가 맞아떨어져야 합니다. 하나는 줄인 방정식에 해가 있다는 것이고, 다른 하나는 그 해들이 한없이 커지지 않는다는 것입니다. 둘 다 같은 사실에서 나옵니다. $u$를 시험장으로 쓰면 $b(u, u, u) = 0$이므로 힘이 하는 일은 모두 점성으로 사라져야 합니다. 그래서 $\lVert \mathsf{D}u \rVert$가 $\lVert \ell \rVert_*/\nu$를 넘으면 점성이 반드시 이깁니다. 큰 구면 위에서 벡터장이 모두 바깥쪽을 향하면 안쪽 어딘가에 영점이 있다는 것이 브라우어 정리의 한 꼴입니다.

극한을 잡을 때는 비선형항이 문제입니다. 기울기가 유계인 열은 약하게만 수렴합니다. 그러나 콤팩트한 포함사상 덕분에 속도 자신은 강하게 수렴하고, 삼중선형 형식은 그런 극한을 견딥니다.

이 정리는 힘이 아무리 커도 해가 있다고 말합니다. 그 흐름이 실제로 보인다는 말은 아닙니다. 힘이 크면 정상해는 불안정해서 작은 흔들림에도 다른 흐름으로 바뀔 수 있습니다. 힘이 클 때 정상해가 여럿일 수 있는지는 또 다른 문제입니다.

벽이 움직이거나 유체가 드나드는 문제, 곧 경계의 속도가 $0$이 아닌 문제는 이 정리에 들어 있지 않습니다. 경계값을 영역 안으로 늘인 흐름을 빼면 비선형항에 새 항이 생기는데, 그 항이 점성보다 작게 되도록 늘이는 일이 따로 필요합니다. 그런 확장을 만드는 정리를 이 사이트에서는 증명하지 않습니다.

## 증명

:::idea
$e_1, \dots, e_K$의 계수를 미지수로 하는 방정식을 만들고, 내적이 $\mathbb{R}^K$의 것과 맞도록 좌표를 잡아 브라우어 정리의 따름정리를 쓴다. 영점이 여럿이면 사전식으로 가장 앞선 것을 골라 해의 열을 규칙으로 정한다. 어림이 고르므로 약하게 수렴하는 부분수열을 잡는다.
:::

:::hint
$|d| = (\lVert \ell \rVert_* + 1)/\nu$인 구면에서, 줄인 방정식의 벡터장과 $d$의 내적의 부호를 구해 보세요.
:::

:::hint
극한에서 모든 $v \in V$를 한꺼번에 다루지 말고 먼저 $v = e_k$로 두세요.
:::

:::proof
**1의 증명.** $u$가 정상 약한 해이면 $v = u$로 두고 삼중선형 형식의 (3)을 써서 $\nu\lVert \mathsf{D}u \rVert^2 = \ell(u) \le \lVert \ell \rVert_*\lVert \mathsf{D}u \rVert$이다. 존재를 보이자.

*줄인 방정식.* 자연수 $K$와 $d \in \mathbb{R}^K$에 대하여 $u_d = \sum_{k=1}^{K}d_k\lambda_k^{-1/2}e_k$로 두면 $\lVert \mathsf{D}u_d \rVert = |d|$이다. 벡터장 $W : \mathbb{R}^K \to \mathbb{R}^K$를
$$
\begin{aligned}
W_k(d) &= \lambda_k^{-1/2}\bigl(\nu\langle \mathsf{D}u_d, \mathsf{D}e_k \rangle \\
&\quad + b(u_d, u_d, e_k) - \ell(e_k)\bigr)
\end{aligned}
$$
로 정한다. 성분은 $d$의 다항식이므로 연속이고, $b(u_d, u_d, u_d) = 0$이므로
$$
\begin{aligned}
\langle W(d), d \rangle &= \nu|d|^2 - \ell(u_d) \\
&\ge |d|(\nu|d| - \lVert \ell \rVert_*)
\end{aligned}
$$
이다. $\varrho = (\lVert \ell \rVert_* + 1)/\nu$로 두면 $|d| = \varrho$일 때 $\langle W(d), d \rangle > 0$이다. 단위 공의 $x$에서 값이 $W(\varrho x)$인 벡터장에 [[brouwer-applications|브라우어 고정점 정리의 따름정리]]의 (5)를 쓰면 $|d| \le \varrho$이고 $W(d) = 0$인 $d$가 있다.

*영점을 정하는 규칙.* 그런 $d$ 전체의 집합은 $\mathbb{R}^K$의 공집합이 아닌 유계 닫힌집합이므로 콤팩트이다. 그 가운데 첫째 좌표가 가장 작은 것만 남기고, 그 가운데 둘째 좌표가 가장 작은 것만 남기는 일을 $K$째 좌표까지 되풀이한다. 단계마다 남는 집합은 공집합이 아닌 콤팩트 집합이고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)), 끝에는 점 하나가 남는다. 이 $d$의 $u_d$를 $u_K$로 쓴다. 이렇게 $K$마다 $u_K$가 정해지고, 모든 $k \le K$에서
$$
\begin{aligned}
&\nu\langle \mathsf{D}u_K, \mathsf{D}e_k \rangle + b(u_K, u_K, e_k) \\
&\quad = \ell(e_k) \qquad (*)
\end{aligned}
$$
이며 $\lVert \mathsf{D}u_K \rVert \le \varrho$이다.

*극한.* [[weakly-convergent-subsequence|유계 수열의 약하게 수렴하는 부분수열]]의 (3)을 힐베르트 공간 $V$에서 $(u_K)$에 쓰면, 수열만으로 정해지는 첨자열 $r$과 $u \in V$가 있어 $(u_{r(i)})$는 $V$에서 $u$로 약하게 수렴한다. $k$를 고정하고 $(*)$에서 $K = r(i)$로 두어 $i \to \infty$로 보내면, 첫째 항은 약한 수렴에 의해, 둘째 항은 삼중선형 형식의 (5)에 의해 수렴하므로 $u$가 $v = e_k$의 등식을 만족한다. 등식의 두 쪽은 $v$에 대하여 선형이고 $V$에서 연속이며, $v \in V$는 $e_1, e_2, \dots$의 일차결합 $P_Kv$의 $V$에서의 극한이므로 모든 $v \in V$에서 성립한다.

**2의 증명.** $v \in \mathbf{H}^1_0(\Omega)^n$에서
$$
\begin{aligned}
\mathcal{F}(v) &= \nu\langle \mathsf{D}u, \mathsf{D}v \rangle + b(u, u, v) \\
&\quad - \ell(v)
\end{aligned}
$$
로 둔다. $|b(u, u, v)| \le N(u)^2\lVert \mathsf{D}v \rVert$이고 나머지는 스토크스 문제의 (3)의 증명에서처럼 눌린다. 1의 어림을 쓰면 $M = \frac{d}{\pi}\lVert f \rVert + \lVert F \rVert$일 때 $\nu\lVert \mathsf{D}u \rVert \le M$이므로 $|\mathcal{F}(v)| \le (2M + N(u)^2)\lVert \mathsf{D}v \rVert$이다. [[pressure-from-a-vanishing-functional|발산이 없는 시험함수에서 사라지는 범함수]]의 (1)을 쓴다.

**3의 증명.** $\lVert \ell_m \rVert_*$는 유계이므로 $\lVert \mathsf{D}u_m \rVert$도 유계이다. 1에서처럼 $V$에서 $u$로 약하게 수렴하는 부분수열을 규칙으로 잡고, $v \in V$를 고정하여 극한을 잡으면 $u$는 힘이 $\ell$인 정상 약한 해이다. 그 부분수열에서
$$
\begin{aligned}
\nu\lVert \mathsf{D}u_m \rVert^2 &= \ell_m(u_m) \\
&= \ell(u_m) + (\ell_m - \ell)(u_m)
\end{aligned}
$$
은 $\ell(u) = \nu\lVert \mathsf{D}u \rVert^2$으로 수렴한다. [[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (2)에 의해 $V$에서 수렴한다.

**4의 증명.** $u$는 콤팩트 집합 $\overline{\Omega}$에서 연속이므로 유계이고, $(u \cdot \nabla)u$의 성분은 연속이고 $\mathcal{R}^2(\Omega)$의 원소이다. 힘을 $f - (u \cdot \nabla)u$로 보고 스토크스 문제의 약한 해의 (5)를 쓰면 $J_\Omega u \in V$이고 모든 $v \in V$에서
$$
\begin{aligned}
&\nu\langle \mathsf{D}J_\Omega u, \mathsf{D}v \rangle \\
&\quad = \langle J_\Omega f, v \rangle - \langle J_\Omega(u \cdot \nabla)u, v \rangle
\end{aligned}
$$
이다. $\varphi \in \mathcal{V}(\Omega)$이면 [[ladyzhenskaya-and-sobolev-inequalities|라디젠스카야 부등식과 소볼레프 부등식]]의 (5)의 (iv)에 의해 $J_\Omega u$의 두 성분의 곱은 $u_ju_i$가 주는 원소이고, $\operatorname{div} u = 0$이므로 부분적분에서
$$
\begin{aligned}
&b(J_\Omega u, J_\Omega u, J_\Omega\varphi) \\
&\quad = -\sum_{i,j=1}^{n}\int_\Omega u_ju_i\,\partial_j\varphi_i \\
&\quad = \int_\Omega\langle (u \cdot \nabla)u, \varphi \rangle
\end{aligned}
$$
이다. 두 쪽은 $V$에서 연속이므로 모든 $v \in V$에서 같다.
:::

## 예시와 반례

:::example[회전하는 힘을 받는 원판]
단위 원판에서 $f = re_\theta$일 때 $u = \frac{r - r^3}{8\nu}e_\theta$는 스토크스 문제의 해입니다. 도는 흐름에서 $(u \cdot \nabla)u = -\frac{|u|^2}{r}e_r$은 $r$만의 함수의 기울기이므로 압력
$$
p(r) = \int_0^r\frac{(s - s^3)^2}{64\nu^2s}\,ds + c
$$
가 비선형항을 지웁니다. 그러므로 (4)에 의해 같은 $u$가 정상 나비에–스토크스 방정식의 약한 해입니다. 힘이 아무리 커도 이 해는 있습니다. 바깥으로 갈수록 압력이 높은 것은 휘저은 물의 가운데가 패는 까닭입니다.
:::

:::example[방정식 하나로 줄인 경우]
$K = 1$이면 $b(e_1, e_1, e_1) = 0$이므로 $(*)$는 $\nu\lambda_1c = \ell(e_1)$이라는 일차방정식이고 해는 하나입니다. $K = 2$이면 계수 $(c_1, c_2)$의 방정식은 $\alpha = b(e_1, e_1, e_2)$, $\beta = b(e_2, e_2, e_1)$일 때
$$
\begin{aligned}
\nu\lambda_1c_1 - \alpha c_1c_2 + \beta c_2^2 &= \ell(e_1), \\
\nu\lambda_2c_2 + \alpha c_1^2 - \beta c_1c_2 &= \ell(e_2)
\end{aligned}
$$
입니다. 첫 식에 $c_1$, 둘째 식에 $c_2$를 곱해 더하면 삼차항이 모두 사라집니다. 해가 여럿일 수 있는 것은 여기서부터입니다.
:::

:::counterexample[비선형항이 에너지를 만들면 해가 없을 수 있다]
$\mathbb{R}$에서 $\nu c - c^2 = s$를 봅니다. 이차항은 $c$를 곱해도 사라지지 않습니다. 이 방정식은 $s > \nu^2/4$이면 실수해가 없습니다. 힘이 크면 해가 없어지는 것입니다. 나비에–스토크스 방정식에서 이런 일이 없는 것은 $b(u, u, u) = 0$ 덕분입니다.
:::

## 확인 질문

:::check[증명에서 영점을 사전식으로 고르는 규칙이 왜 필요한가?]
$K$마다 해가 있다는 것만으로는 해의 열이 생기지 않습니다. 해가 여럿일 수 있으므로 무한히 많은 $K$에서 하나씩 고르는 일이 필요하고, 그것을 규칙으로 정해 두면 골라잡는 원리에 기대지 않아도 됩니다. 부분수열도 그 열만으로 정해지는 첨자열을 씁니다.
:::

:::check[힘이 기울기이면 정상 약한 해는 무엇인가?]
$\ell = 0$이므로 (1)에서 $\nu\lVert \mathsf{D}u \rVert^2 = 0$이고 $u = 0$뿐입니다. 막힌 그릇에서 기울기인 힘은 흐름을 만들지 않습니다.
:::
