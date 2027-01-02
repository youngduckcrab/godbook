---
title: 유계 영역의 헬름홀츠 방정식과 공명
title_en: The Interior Helmholtz Problem and Resonance
aliases: [안쪽 헬름홀츠 문제, 내부 디리클레 문제와 공명, 헬름홀츠 방정식의 공명, interior Dirichlet problem for the Helmholtz equation, resonance of a bounded domain]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35P05", "35J25"]
level: grad
summary: 유계 영역의 경계에서 값이 0 인 헬름홀츠 문제는 파수의 제곱이 디리클레 고윳값이 아니면 해가 하나이고, 해를 만드는 작용소의 크기는 가장 가까운 고윳값까지의 거리의 역수이다. 경계 자료가 있을 때 풀리는 조건과 형식이 강압적이지 않게 되는 까닭을 적는다.
requires: [time-harmonic-waves, dirichlet-eigenvalues-of-a-bounded-open-set, poincare-friedrichs-inequality, complex-l2-and-sobolev-spaces, orthonormal-basis-of-a-hilbert-space, regularity-up-to-the-boundary, classical-and-weak-solutions, vanishing-boundary-values-criterion, boundary-trace-on-smooth-domains, divergence-theorem-on-smooth-domains, lax-milgram-theorem, helmholtz-equation-on-an-interval]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Linear Elliptic Partial Differential Equations 장, Existence and Uniqueness of Solutions 절의 Eigenvalue Problems for the Laplacian Operator (continued) 소절, elliptic.tex:3094–3186; Laplace Equation 장, Eigenvalue Problem in a Rectangle 소절, laplace.tex:5779–5895"
    checked: original
    note: "디리클레 고윳값 문제의 약한 꼴과 고유함수의 직교, 푸아송 방정식을 고유함수로 펼쳐 계수를 고윳값으로 나누는 예가 있다. 직사각형의 고윳값과 고유함수를 적고 두 변이 같으면 1, 2 와 2, 1 의 고윳값이 겹친다고 말하는 둘째 위치는 예시 '정사각형에서 공명에 다가가기'의 고윳값과 같은 대상이다. 고윳값을 뺀 방정식의 작용소 크기, 띠에 드는 영역의 어림, 경계 자료의 조건은 이 사이트에서 적고 증명했다."
  - ref: diwan-moiola-spence-coercive-formulations
    loc: "2.1.3절 Lemma 2.7 p.5"
    checked: original
    note: "임피던스 문제의 형식에 대하여 k² 이 첫 디리클레 고윳값 이상이면 자기 자신과 짝지은 값이 0 인 v 가 있고, k 가 작으면 강압적이라고 적으며 증명은 다른 문헌에 맡긴다. 경계에서 0 인 함수에서는 그 형식이 (4)의 q 와 같으므로, (4)와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 열린집합이고 $k > 0$이다. $\mathbf{L}^2(\Omega; \mathbb{C})$와 $\mathbf{H}^1_0(\Omega; \mathbb{C})$는 [[complex-l2-and-sobolev-spaces|복소수값 𝐋² 과 소볼레프 공간]]의 것이고, $(\lambda_j)$와 $(e_j)$는 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 목록과 고유벡터의 정규직교 기저, $E_\lambda(\Omega)$는 그 고유공간이다. $f \in \mathbf{L}^2(\Omega; \mathbb{C})$에 대하여 모든 $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$에서
$$
\langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle = \langle f, v \rangle \qquad (\mathrm{D})
$$
인 $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$를, $-\operatorname{lap} u - k^2u = f$이고 경계에서 $0$인 문제의 **약한 해**라 한다. $k^2$이 $\Omega$의 디리클레 고윳값일 때 $k$에서 **공명**(resonance)이 일어난다고 한다.

다음이 성립한다.

1. (**공명이 아닐 때의 크기**) $k^2$이 디리클레 고윳값이 아니라 하자. $d = \min_j|\lambda_j - k^2|$는 양수이고, 약한 해는 정확히 하나이며 $f_j = \langle f, e_j \rangle$로 쓰면
   $$
   u = \sum_{j=1}^\infty\frac{f_j}{\lambda_j - k^2}\,e_j
   $$
   이다. $f$를 $u$로 보내는 $\mathbf{L}^2(\Omega; \mathbb{C})$의 작용소의 노름은 정확히 $\frac1d$이고, $\lVert \mathsf{D}u \rVert^2 \le \bigl(\frac1d + \frac{k^2}{d^2}\bigr)\lVert f \rVert^2$이다.
2. (**좁은 영역에는 낮은 공명이 없다**) 한 좌표 $x_i$와 실수 $\alpha$, $\ell > 0$이 있어 $\Omega$의 모든 점에서 $\alpha < x_i < \alpha + \ell$이고 $k < \frac{\pi}{\ell}$이면, $k$에서 공명이 일어나지 않고 약한 해는
   $$
   \lVert u \rVert \le \frac{\lVert f \rVert}{\pi^2/\ell^2 - k^2}
   $$
   를 만족한다.
3. (**경계 자료**) $\Omega$의 경계가 매끄럽고 $g : \mathbb{R}^n \to \mathbb{C}$가 매끄럽다고 하자. $\Omega$에서 $\operatorname{lap} u + k^2u = 0$, $\partial\Omega$에서 $u = g$이고 실수부와 허수부가 $C^\infty(\overline{\Omega})$의 원소인 $u$가 있는 것은 정확히, 모든 $e \in E_{k^2}(\Omega)$에서
   $$
   \int_{\partial\Omega} g\,\partial_\nu e\,d\sigma = 0
   $$
   일 때이다. 여기서 $e$는 [[regularity-up-to-the-boundary|경계까지의 정칙성]]의 (3)의 매끄러운 함수로 읽는다. 공명이 아니면 이 조건은 비어 있고 $u$는 정확히 하나이다. 공명이면 두 해의 실수부의 차와 허수부의 차는 $E_{k^2}(\Omega)$의 원소를 준다.
4. (**강압적이지 않게 되는 파수**) $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$에 대하여 $q(v) = \lVert \mathsf{D}v \rVert^2 - k^2\lVert v \rVert^2$이라 하자. $k^2 < \lambda_1$이면 $q(v) \ge \bigl(1 - \frac{k^2}{\lambda_1}\bigr)\lVert \mathsf{D}v \rVert^2$이다. $k^2 \ge \lambda_1$이면 $0$이 아닌 $v$ 가운데 $q(v) = 0$인 것이 있다. 따라서 이때 (D)의 왼쪽의 형식은 [[lax-milgram-theorem|랙스–밀그램 정리]]의 뜻으로 강압적이지 않다. $k^2 > \lambda_1$이면 $q(e_1) < 0$이다.
5. (**연속인 경계값의 유일성**) $k^2$이 디리클레 고윳값이 아니라 하자. $f_0 : \Omega \to \mathbb{C}$와 $g : \partial\Omega \to \mathbb{C}$가 주어졌을 때, $\overline{\Omega}$에서 연속이고 $\Omega$에서 두 번 연속미분가능하며 $\Omega$에서 $-\operatorname{lap} u - k^2u = f_0$, $\partial\Omega$에서 $u = g$인 $u : \overline{\Omega} \to \mathbb{C}$는 많아야 하나이다. 경계가 매끄럽다고 가정하지 않는다.
:::

:::english
Let $n$ be a natural number, $\Omega \subseteq \mathbb{R}^n$ a nonempty bounded open set and $k > 0$. Let $(\lambda_j)$ be the list of Dirichlet eigenvalues of $\Omega$, $(e_j)$ an orthonormal basis of eigenvectors and $E_\lambda(\Omega)$ the eigenspaces. For $f \in \mathbf{L}^2(\Omega; \mathbb{C})$ a **weak solution** of $-\operatorname{lap} u - k^2u = f$ with zero boundary values is a $u \in \mathbf{H}^1_0(\Omega; \mathbb{C})$ such that
$$
\langle \mathsf{D}u, \mathsf{D}v \rangle - k^2\langle u, v \rangle = \langle f, v \rangle \qquad (\mathrm{D})
$$
for all $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$. We say that **resonance** occurs at $k$ if $k^2$ is a Dirichlet eigenvalue of $\Omega$.

1. (**Size away from resonance**) Suppose $k^2$ is not a Dirichlet eigenvalue. Then $d = \min_j|\lambda_j - k^2|$ is positive, there is exactly one weak solution, and $u = \sum_j(\lambda_j - k^2)^{-1}\langle f, e_j \rangle e_j$. The operator on $\mathbf{L}^2(\Omega; \mathbb{C})$ taking $f$ to $u$ has norm exactly $1/d$, and $\lVert \mathsf{D}u \rVert^2 \le (d^{-1} + k^2d^{-2})\lVert f \rVert^2$.
2. (**Narrow domains have no low resonances**) If for some coordinate $x_i$ and reals $\alpha$, $\ell > 0$ all points of $\Omega$ satisfy $\alpha < x_i < \alpha + \ell$, and $k < \pi/\ell$, then there is no resonance at $k$ and the weak solution satisfies $\lVert u \rVert \le \lVert f \rVert/(\pi^2/\ell^2 - k^2)$.
3. (**Boundary data**) Let $\Omega$ have smooth boundary and let $g : \mathbb{R}^n \to \mathbb{C}$ be smooth. A function $u$ with real and imaginary parts in $C^\infty(\overline{\Omega})$, $\operatorname{lap} u + k^2u = 0$ in $\Omega$ and $u = g$ on $\partial\Omega$ exists exactly when $\int_{\partial\Omega}g\,\partial_\nu e\,d\sigma = 0$ for all $e \in E_{k^2}(\Omega)$. Without resonance the condition is void and $u$ is unique. With resonance the real and imaginary parts of the difference of two solutions give elements of $E_{k^2}(\Omega)$.
4. (**Where coercivity is lost**) Let $q(v) = \lVert \mathsf{D}v \rVert^2 - k^2\lVert v \rVert^2$ for $v \in \mathbf{H}^1_0(\Omega; \mathbb{C})$. If $k^2 < \lambda_1$, then $q(v) \ge (1 - k^2/\lambda_1)\lVert \mathsf{D}v \rVert^2$. If $k^2 \ge \lambda_1$, there is a nonzero $v$ with $q(v) = 0$, so the form in (D) is not coercive in the sense of the Lax–Milgram theorem. If $k^2 > \lambda_1$, then $q(e_1) < 0$.
5. (**Uniqueness for continuous boundary values**) Suppose $k^2$ is not a Dirichlet eigenvalue. Given $f_0 : \Omega \to \mathbb{C}$ and $g : \partial\Omega \to \mathbb{C}$, there is at most one $u : \overline{\Omega} \to \mathbb{C}$, continuous on $\overline{\Omega}$ and twice continuously differentiable in $\Omega$, with $-\operatorname{lap} u - k^2u = f_0$ in $\Omega$ and $u = g$ on $\partial\Omega$. No smoothness of the boundary is assumed.
:::

## 직관

방 안의 공기에는 저절로 내는 음이 있습니다. 벽에서 압력이 $0$인 방이라면 그 음들의 파수의 제곱이 디리클레 고윳값 $\lambda_1 \le \lambda_2 \le \cdots$입니다. 스피커로 파수 $k$의 소리를 내면 방은 자기 음 하나하나로 나누어 대답합니다. $j$번째 음으로는 힘의 그 성분 $f_j$를 $\lambda_j - k^2$으로 나눈 만큼 떨립니다. 나누는 수가 작을수록, 곧 스피커의 음이 방의 음에 가까울수록 크게 떨립니다.

(1)은 이 이야기를 수로 바꾼 것입니다. 방의 대답이 가장 커질 수 있는 비율은 가장 가까운 음까지의 거리 하나로 정확히 정해집니다. 방의 음을 모두 몰라도 가장 가까운 음 하나만 알면 됩니다.

(4)는 풀이 방법에 관한 이야기입니다. 푸아송 방정식은 에너지를 가장 작게 하는 문제로 풀 수 있었습니다. 파수가 커져 $k^2$이 $\lambda_1$에 이르면 이 방법이 통하지 않습니다. 에너지가 음수가 되는 방향이 생기기 때문입니다. 해가 없어진다는 뜻은 아닙니다. 공명만 아니면 해는 여전히 하나이고, 그것을 보이는 방법이 달라질 뿐입니다.

## 증명

:::idea
(D)에 $v = e_j$를 넣으면 계수의 방정식 $(\lambda_j - k^2)\langle u, e_j \rangle = f_j$가 된다. 크기는 파스발 등식에서 나온다. (3)은 $g$를 빼서 경계값을 $0$으로 만들고, 풀리는 조건을 그린 항등식으로 경계의 적분으로 바꾼다.
:::

:::hint[1]
(1)에서 노름이 $1/d$보다 작을 수 없다는 것을 보이려면 $f$를 무엇으로 잡으면 되는가?
:::

:::hint[2]
(4)에서 $k^2$이 두 고윳값 사이에 있으면 두 고유벡터를 섞어 보라.
:::

:::proof
**준비.** (D)는 $v$가 실수인 원소일 때만 확인하면 된다. 두 쪽이 $v$에 대하여 켤레선형이기 때문이다. 실수인 $v$에서 (D)의 실수부와 허수부는 $\operatorname{Re}u$, $\operatorname{Re}f$의 식과 $\operatorname{Im}u$, $\operatorname{Im}f$의 식이다. 그러므로 $u$가 $f$의 약한 해인 것은 정확히 실수부와 허수부가 각각 유계 열린집합의 디리클레 고윳값의 (7)의 조건을 $\mu = k^2$으로 만족할 때이다.

**1의 증명.** $\lambda_j$는 한없이 커지므로 $|\lambda_j - k^2|$의 최솟값이 있고, $k^2$이 고윳값이 아니므로 $d > 0$이다. 그 (7)의 (i)에 의해 약한 해는 정확히 하나이다. (D)에 $v = e_j$를 넣으면 $e_j$가 고유벡터이므로 $(\lambda_j - k^2)\langle u, e_j \rangle = f_j$이다. $\{e_j\}$는 $\mathbf{L}^2(\Omega)$의 정규직교 기저이고 복소수값 𝐋² 과 소볼레프 공간의 (1)의 (ii)에 의해 $\mathbf{L}^2(\Omega; \mathbb{C})$의 정규직교 기저이기도 하다. 그러므로 [[orthonormal-basis-of-a-hilbert-space|힐베르트 공간의 정규직교 기저]]의 (1)에 의해 급수의 식과
$$
\begin{aligned}
\lVert u \rVert^2 &= \sum_{j=1}^\infty\frac{|f_j|^2}{(\lambda_j - k^2)^2} \\
&\le \frac{1}{d^2}\sum_{j=1}^\infty|f_j|^2 = \frac{\lVert f \rVert^2}{d^2}
\end{aligned}
$$
을 얻는다. $|\lambda_j - k^2| = d$인 $j$에 대하여 $f = e_j$이면 $u = (\lambda_j - k^2)^{-1}e_j$이므로 $\lVert u \rVert = \frac1d\lVert f \rVert$이다. 곧 작용소의 노름은 정확히 $\frac1d$이다. 마지막으로 (D)에 $v = u$를 넣으면
$$
\begin{aligned}
\lVert \mathsf{D}u \rVert^2 &= \operatorname{Re}\langle f, u \rangle + k^2\lVert u \rVert^2 \\
&\le \frac{\lVert f \rVert^2}{d} + \frac{k^2\lVert f \rVert^2}{d^2}
\end{aligned}
$$
이다.

**2의 증명.** [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $\lVert v \rVert \le \frac{\ell}{\pi}\lVert \mathsf{D}v \rVert$이다. $v = e_1$을 넣으면 $\lambda_1 = \lVert \mathsf{D}e_1 \rVert^2 \ge \frac{\pi^2}{\ell^2}$이다. 그러므로 모든 $j$에서 $\lambda_j - k^2 \ge \frac{\pi^2}{\ell^2} - k^2 > 0$이고, $k^2$은 고윳값이 아니며 $d \ge \frac{\pi^2}{\ell^2} - k^2$이다. (1)을 쓴다.

**3의 증명.** 준비와 같은 까닭으로 $g$가 실숫값이고 $u$도 실숫값이라 해도 된다. $F = \operatorname{lap} g + k^2g$를 $\overline{\Omega}$로 제한한 것은 $C^\infty(\overline{\Omega})$의 원소이다. $w = u - g$로 쓰자.

$u \in C^\infty(\overline{\Omega})$가 적은 문제의 해라는 것은 $w \in C^\infty(\overline{\Omega})$가 $\Omega$에서 $-\operatorname{lap} w - k^2w = F$, $\partial\Omega$에서 $w = 0$을 만족한다는 것이다. 이것이 $\mathbf{H}^1_0(\Omega)$의 약한 해와 같은 말임을 보인다.
- $w$가 이런 함수이면 $\overline{\Omega}$에서 연속이고 편도함수가 유계이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J_\Omega w \in \mathbf{H}^1_0(\Omega)$이고, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega w$는 오른쪽이 $J_\Omega(k^2w + F)$인 푸아송 방정식의 약한 해이다. 곧 $J_\Omega w$는 오른쪽이 $J_\Omega F$이고 $\mu = k^2$인 약한 해이다.
- 거꾸로 $z \in \mathbf{H}^1_0(\Omega)$가 오른쪽이 $J_\Omega F$인 약한 해이면 $z$는 오른쪽이 $J_\Omega F + k^2z$인 푸아송 방정식의 약한 해이다. $F$의 모든 편도함수가 유계이므로 $J_\Omega F$는 모든 자연수 $m$에서 $\mathbf{H}^m(\Omega)$에 든다. 경계까지의 정칙성의 (1)의 (ii)에 의해, $z \in \mathbf{H}^m(\Omega)$이면 $J_\Omega F + k^2z \in \mathbf{H}^m(\Omega)$이므로 $z \in \mathbf{H}^{m+2}(\Omega)$이다. $z \in \mathbf{H}^1(\Omega)$에서 시작하면 $z$는 모든 $\mathbf{H}^m(\Omega)$에 들고, 그 항목의 (6)에 의해 $z = J_\Omega w$인 $w \in C^\infty(\overline{\Omega})$가 있다. 고전적 해와 약한 해의 (2)에 의해 $\Omega$에서 $-\operatorname{lap} w - k^2w = F$이고, [[boundary-trace-on-smooth-domains|매끄러운 경계에서의 경계 자취]]의 (1)과 (4)에 의해 $\partial\Omega$에서 $w = 0$이다.

따라서 해가 있는 것은 정확히 $J_\Omega F$가 오른쪽인 약한 해가 있을 때이다. 공명이 아니면 (1)에 의해 그것은 늘 정확히 하나 있다. 공명이면 디리클레 고윳값의 (7)의 (ii)에 의해 그것은 정확히 모든 $e \in E_{k^2}(\Omega)$에서 $\int_\Omega Fe = 0$일 때이고, 두 해의 차는 $E_{k^2}(\Omega)$의 원소이다. $e$를 매끄러운 함수로 읽으면 $\Omega$에서 $\operatorname{lap} e = -k^2e$이고 $\partial\Omega$에서 $e = 0$이므로 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (4)에 의해
$$
\begin{aligned}
\int_\Omega Fe &= \int_\Omega\bigl(e\operatorname{lap} g - g\operatorname{lap} e\bigr) \\
&= \int_{\partial\Omega}\bigl(e\,\partial_\nu g - g\,\partial_\nu e\bigr)\,d\sigma \\
&= -\int_{\partial\Omega} g\,\partial_\nu e\,d\sigma
\end{aligned}
$$
이다.

**4의 증명.** 디리클레 고윳값의 (1)의 (ii)에 의해 실수인 $v$에서 $\lambda_1\lVert v \rVert^2 \le \lVert \mathsf{D}v \rVert^2$이고, 실수부와 허수부에 쓰고 더하면 복소수값인 $v$에서도 그렇다. $k^2 < \lambda_1$이면 $k^2\lVert v \rVert^2 \le \frac{k^2}{\lambda_1}\lVert \mathsf{D}v \rVert^2$이므로 첫 문장이 나온다.

$k^2 \ge \lambda_1$이라 하자. 어떤 $j$에서 $k^2 = \lambda_j$이면 $v = e_j$가 $q(v) = 0$이다. 아니면 $\lambda_1 < k^2 < \lambda_j$인 $j$가 있다. $a = \sqrt{\lambda_j - k^2}$, $b = \sqrt{k^2 - \lambda_1}$, $v = ae_1 + be_j$라 하면 $e_1$과 $e_j$는 $\mathbf{L}^2$에서도 기울기의 내적에서도 직교하므로
$$
\begin{aligned}
q(v) &= a^2(\lambda_1 - k^2) + b^2(\lambda_j - k^2) \\
&= 0
\end{aligned}
$$
이고 $v \ne 0$이다. 강압적이면 $0$이 아닌 모든 $v$에서 $|q(v)| > 0$이어야 하므로 형식은 강압적이지 않다. $q(e_1) = \lambda_1 - k^2$이므로 마지막 문장도 성립한다.

**5의 증명.** 두 해의 차 $z$는 $\overline{\Omega}$에서 연속이므로 유계이고, $\partial\Omega$에서 $0$이며 $\Omega$에서 $-\operatorname{lap} z = k^2z$이다. 실수부와 허수부를 따로 보면 된다. $\operatorname{lap} z$는 유계이고 연속이며 $\Omega$가 유계이므로 $\mathcal{R}^2(\Omega)$의 원소이다. 고전적 해와 약한 해의 (1)에 의해 $J_\Omega z$는 오른쪽이 $k^2J_\Omega z$인 디리클레 문제의 약한 해이다. 곧 $J_\Omega z \in E_{k^2}(\Omega) = \{0\}$이고, $z$는 연속이므로 $z = 0$이다.
:::

## 예시와 반례

:::example[정사각형에서 공명에 다가가기]
$\Omega = (0, 1)^2$의 디리클레 고윳값은 $(m_1^2 + m_2^2)\pi^2$입니다. 작은 것부터 $2\pi^2 \approx 19.739$, $5\pi^2 \approx 49.348$(두 번), $8\pi^2 \approx 78.957$입니다. $k^2 = 49.3$이면 가장 가까운 고윳값까지의 거리가 $d \approx 0.04802$이므로 (1)의 노름은 약 $20.8$입니다. 정확히 $f = \sin(\pi x_1)\sin(2\pi x_2)$가 그만큼 커집니다. $f = \sin(\pi x_1)\sin(\pi x_2)$이면 $\frac{1}{|19.739 - 49.3|} \approx 0.034$배가 될 뿐입니다. 같은 파수에서도 힘의 모양에 따라 대답이 다릅니다.
:::

:::example[구간에서 (3)의 조건 읽기]
$\Omega = (0, 1)$, $k = \pi$라 합니다. $E_{\pi^2}(\Omega)$는 $e(x) = \sin(\pi x)$의 상수배입니다. 바깥쪽 법선도함수는 $x = 0$에서 $-e'(0) = -\pi$, $x = 1$에서 $e'(1) = -\pi$입니다. 그러므로 $u'' + \pi^2u = 0$, $u(0) = g(0)$, $u(1) = g(1)$이 풀리는 조건은 $g(0) + g(1) = 0$입니다. 실제로 해는 $a\cos\pi x + b\sin\pi x$이고 $u(1) = -a = -u(0)$입니다. 이 구간에서 힘이 있는 경우는 [[helmholtz-equation-on-an-interval|구간의 헬름홀츠 방정식]]의 (1)에 있습니다.
:::

:::counterexample[공명이면 (5)의 유일성이 깨진다]
$\Omega = (0, 1)^2$, $k^2 = 2\pi^2$이라 합니다. $u = 0$과 $u = \sin(\pi x_1)\sin(\pi x_2)$는 모두 $\overline{\Omega}$에서 연속이고, 안에서 $\operatorname{lap} u + k^2u = 0$, 경계에서 $0$입니다. 조화함수에서는 경계에서 $0$이면 안에서도 $0$이었습니다. 헬름홀츠 방정식에서는 이런 까닭으로 최대원리를 쓸 수 없습니다.
:::

:::counterexample[띠의 너비보다 조금 큰 파수]
(2)의 $k < \pi/\ell$는 더 늦출 수 없습니다. $n = 1$이고 $\Omega = (0, \ell)$이면 $k = \pi/\ell$에서 $\sin(\pi x/\ell)$이 공명을 일으킵니다. 거꾸로 $k > \pi/\ell$라고 꼭 공명인 것은 아닙니다. 정사각형 $(0, 1)^2$에서 $\pi = 3.1416 < k = 4$이지만 $16 < 2\pi^2$이므로 공명이 아니고, $k^2 < \lambda_1$이므로 형식은 여전히 강압적입니다.
:::

## 확인 질문

:::check[공명이 아니면 k² 이 아주 커도 (1)의 노름이 작을 수 있는가?]
구간 $(0, 1)$에서는 그렇습니다. 고윳값 $m^2\pi^2$의 간격이 $m$이 커질수록 벌어지므로, 이웃한 두 고윳값의 가운데에 $k^2$을 잡으면 $d = \frac{(2m + 1)\pi^2}{2}$이 되어 노름이 작아집니다. 평면의 정사각형 $(0, 1)^2$에서는 간격이 그렇게 벌어지지 않습니다. 이를테면 $m \ge 2$마다 $2m^2\pi^2$과 $\bigl((m - 1)^2 + (m + 1)^2\bigr)\pi^2 = (2m^2 + 2)\pi^2$이 모두 고윳값입니다. 어느 영역에서나 $k^2$을 고윳값에 가까이 잡으면 노름은 한없이 커집니다.
:::

:::check[(4)에서 강압적이지 않다는 것은 해가 없다는 뜻인가?]
아닙니다. 강압적이라는 것은 랙스–밀그램 정리를 바로 쓰기 위한 조건입니다. $k^2 > \lambda_1$이어도 고윳값만 아니면 (1)에 의해 해는 정확히 하나입니다. 다만 그 해는 에너지를 가장 작게 하는 함수가 아니고, 해의 크기를 강압성의 상수로 어림할 수도 없습니다.
:::
