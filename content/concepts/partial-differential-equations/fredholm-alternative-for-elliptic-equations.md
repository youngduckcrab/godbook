---
title: 타원형 방정식의 양자택일
title_en: The Fredholm Alternative for Elliptic Equations
aliases: [타원형 방정식의 프레드홀름 양자택일, 고르딩 부등식, 풀릴 조건과 수반 문제, "Gårding's inequality", solvability condition, adjoint problem]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35D30", "47A53"]
level: grad
summary: 일차항과 부호를 가정하지 않은 영차항이 있는 타원형 방정식의 디리클레 문제에서, 모든 오른쪽에 대하여 해가 하나이거나 동차 방정식에 0 이 아닌 해가 유한차원만큼 있다는 것을 증명한다. 둘째 경우에는 오른쪽이 수반 문제의 해와 모두 직교할 때만 풀린다.
requires: [open-set-in-metric-space, integral-on-an-open-set, l2-space-of-an-open-set, multiplication-operators-on-l2-of-an-open-set, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, weak-solution-of-the-dirichlet-problem, lax-milgram-theorem, rellich-theorem, compact-operator, hilbert-space-adjoint, fredholm-alternative, poincare-friedrichs-inequality, dirichlet-eigenvalues-of-a-bounded-open-set, orthonormal-basis-of-a-hilbert-space, invertible-operators-and-neumann-series, classical-and-weak-solutions]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "고르딩 부등식 ell_garding1 (elliptic.tex:1633–1650), 정리 ell_exist_th2 (elliptic.tex:1971–1993)와 그 증명 (elliptic.tex:1995 아래)"
    checked: original
    note: "출처는 일반 차수의 강한 타원형 작용소를 다루고, 고르딩 부등식에서 주된 계수가 경계까지 연속이고 경계가 두 번 연속미분가능하다고 가정한다. 여기서는 2차의 발산 꼴이므로 계수가 유계이고 상자마다 적분가능하다는 것만으로 부등식이 곧바로 나오고 경계에 관한 가정도 없다. 두 핵의 차원이 같다는 것과 직교 조건은 출처의 정리와 같고, 낮은 차수의 항을 더해 강압적으로 만든 뒤 콤팩트 작용소의 정리를 쓰는 길도 같다. (4)와 (5)는 라플라시안의 경우와 일차항이 없는 경우에 앞의 번호를 적용한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 [[open-set-in-metric-space|열린집합]]이다. 경계에 관한 가정은 없다. $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\lVert \cdot \rVert_{\mathbf{H}^1}$은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{L}^2(\Omega)$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}u$는 [[weak-derivative|약한 도함수]], $\mathsf{M}_g$와 $\mathsf{M}_A$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 것이다.

**방정식.** $A$는 $(A, 0)$이 상수 $c > 0$, $C$로 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 계수의 조건을 만족하는 $n \times n$ 행렬값 함수이고, $b_1, \dots, b_n, c_0 : \Omega \to \mathbb{R}$는 유계이며 [[integral-on-an-open-set|상자마다 적분가능]]하다고 하자. $A(x)$가 대칭이라고도, $c_0 \ge 0$이라고도 가정하지 않는다. $v, u \in \mathbf{H}^1_0(\Omega)$에 대하여
$$
\begin{aligned}
a(v, u) &= \langle \mathsf{D}v, \mathsf{M}_A\mathsf{D}u \rangle \\
&\quad + \sum_{j=1}^{n}\langle v, \mathsf{M}_{b_j}\mathsf{D}_ju \rangle + \langle v, \mathsf{M}_{c_0}u \rangle
\end{aligned}
$$
로 둔다. $f \in \mathbf{L}^2(\Omega)$일 때 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $a(v, u) = \langle v, f \rangle$인 $u \in \mathbf{H}^1_0(\Omega)$를
$$
\begin{aligned}
&-\operatorname{div}(A\operatorname{grad} u) \\
&\quad + \sum_{j=1}^{n}b_j\,\partial_ju + c_0u = f
\end{aligned}
$$
의 경계에서 $0$인 **약한 해**라 한다. 또
$$
\begin{aligned}
\mathcal{N} &= \{u \in \mathbf{H}^1_0(\Omega) : \\
&\quad \text{모든 } v \in \mathbf{H}^1_0(\Omega)\text{에서 } a(v, u) = 0\}, \\
\mathcal{N}^* &= \{z \in \mathbf{H}^1_0(\Omega) : \\
&\quad \text{모든 } v \in \mathbf{H}^1_0(\Omega)\text{에서 } a(z, v) = 0\}
\end{aligned}
$$
로 둔다. $\mathcal{N}$은 동차 방정식의 약한 해 전체이고, $\mathcal{N}^*$는 두 자리를 바꾼 형식의 동차 방정식, 곧 **수반 문제**(adjoint problem)의 약한 해 전체이다.

다음이 성립한다.

1. (고르딩 부등식) $c$와 $b_j$, $c_0$의 크기만으로 정해지는 실수 $K_0 \ge 0$이 있어 모든 $u \in \mathbf{H}^1_0(\Omega)$에서
   $$
   a(u, u) \ge \frac{c}{2}\lVert \mathsf{D}u \rVert^2 - K_0\lVert u \rVert^2
   $$
   이다.
2. (양자택일) 다음 둘 가운데 정확히 하나가 성립한다.
   - (i) 모든 $f \in \mathbf{L}^2(\Omega)$에 대하여 약한 해가 정확히 하나 있다. 이때 $f$에 따르지 않는 실수 $C'$이 있어 $\lVert u \rVert_{\mathbf{H}^1} \le C'\lVert f \rVert$이다.
   - (ii) $\mathcal{N} \ne \{0\}$이다.
3. (풀릴 조건) $\mathcal{N}$과 $\mathcal{N}^*$는 유한차원이고 $\dim \mathcal{N} = \dim \mathcal{N}^*$이다. $f \in \mathbf{L}^2(\Omega)$에 대하여 약한 해가 있는 것은 정확히 모든 $z \in \mathcal{N}^*$에서 $\langle f, z \rangle = 0$일 때이다. $u_0$이 약한 해이면 약한 해 전체는 $\{u_0 + w : w \in \mathcal{N}\}$이다.
4. (라플라시안) $\mu$가 실수이고 $A$가 단위행렬, $b_j = 0$, $c_0 = -\mu$라 하자. 그러면 $\mathcal{N} = \mathcal{N}^*$이고 이것은 [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 $E_\mu(\Omega)$이다. $u \in \mathbf{H}^1_0(\Omega)$가 $-\operatorname{lap} u = \mu u + f$의 약한 해이면, $\lambda_k = \lambda_k(\Omega)$의 고유벡터로 이루어진 정규직교 기저 $(e_k)$에 대하여 모든 $k$에서
   $$
   (\lambda_k - \mu)\langle u, e_k \rangle = \langle f, e_k \rangle
   $$
   이다.
5. (늘 풀리는 경우) 모든 $b_j = 0$이고 $c_0 \ge 0$이면 (2)의 (i)이 성립한다.
:::

:::english
Let $\Omega \subset \mathbb{R}^n$ be a nonempty bounded open set (no assumption on the boundary), let $A$ satisfy the coefficient conditions with constants $c > 0$, $C$, and let $b_1, \dots, b_n, c_0$ be bounded and integrable on every box. Neither symmetry of $A(x)$ nor $c_0 \ge 0$ is assumed. Put $a(v, u) = \langle \mathsf{D}v, \mathsf{M}_A\mathsf{D}u \rangle + \sum_j\langle v, \mathsf{M}_{b_j}\mathsf{D}_ju \rangle + \langle v, \mathsf{M}_{c_0}u \rangle$ on $\mathbf{H}^1_0(\Omega)$. A **weak solution** vanishing on the boundary is $u \in \mathbf{H}^1_0(\Omega)$ with $a(v, u) = \langle v, f \rangle$ for all $v \in \mathbf{H}^1_0(\Omega)$. Let $\mathcal{N} = \{u : a(v, u) = 0 \text{ for all } v\}$ and $\mathcal{N}^* = \{z : a(z, v) = 0 \text{ for all } v\}$; the latter consists of the weak solutions of the homogeneous **adjoint problem**.

1. (Gårding) There is $K_0 \ge 0$, depending only on $c$ and the sizes of $b_j$, $c_0$, with $a(u, u) \ge \frac{c}{2}\lVert \mathsf{D}u \rVert^2 - K_0\lVert u \rVert^2$.
2. (Alternative) Exactly one of the following holds: (i) for every $f \in \mathbf{L}^2(\Omega)$ there is exactly one weak solution, and then $\lVert u \rVert_{\mathbf{H}^1} \le C'\lVert f \rVert$ with $C'$ independent of $f$; (ii) $\mathcal{N} \ne \{0\}$.
3. (Solvability) $\dim \mathcal{N} = \dim \mathcal{N}^* < \infty$. A weak solution for $f$ exists if and only if $\langle f, z \rangle = 0$ for all $z \in \mathcal{N}^*$, and then the weak solutions are $u_0 + w$, $w \in \mathcal{N}$.
4. (Laplacian) If $A$ is the identity, $b_j = 0$ and $c_0 = -\mu$, then $\mathcal{N} = \mathcal{N}^* = E_\mu(\Omega)$, and a weak solution $u$ of $-\operatorname{lap} u = \mu u + f$ satisfies $(\lambda_k - \mu)\langle u, e_k \rangle = \langle f, e_k \rangle$ for an orthonormal basis $(e_k)$ of eigenvectors.
5. If all $b_j = 0$ and $c_0 \ge 0$, case (2)(i) holds.
:::

## 직관

연립일차방정식 $Mx = y$에서 행렬이 정사각이면, 해가 하나뿐이라는 것과 모든 $y$에 해가 있다는 것이 같은 말입니다. 그렇지 않을 때는 $y$가 $M^Tz = 0$인 모든 $z$와 직교할 때만 풀립니다. 이 정리는 타원형 방정식의 디리클레 문제가 정사각행렬처럼 움직인다는 것입니다.

무한차원에서 이런 일이 늘 일어나지는 않습니다. 여기서는 해를 주는 작용소가 콤팩트이기 때문에 일어납니다. 방정식의 양쪽에 큰 상수의 $K$배 $Ku$를 더하면 형식이 강압적이 되어 언제나 풀립니다. 그 해를 주는 작용소를 $T$라 하면 원래의 방정식은 $u - KTu = Tf$가 되고, $T$는 에너지가 유한한 원소를 내놓으므로 콤팩트입니다.

물리의 말로 (ii)는 공명입니다. $-\operatorname{lap} u = \mu u + f$에서 $\mu$가 고윳값이면 거기에 해당하는 진동이 힘이 없어도 남아 있을 수 있고, 힘 $f$가 그 진동에 힘을 보태지 않을 때만 정상 상태가 있습니다.

## 증명

:::idea
$a$에 $K\langle v, u \rangle$를 더해 강압적으로 만들고, 그 해를 주는 작용소 $T$로 방정식을 $u - KTu = Tf$로 바꿉니다. 그다음은 콤팩트 작용소의 양자택일입니다. $T$의 수반작용소가 수반 문제의 해를 주는 작용소라는 것이 (3)의 열쇠입니다.
:::

:::hint
일차항 $\langle u, \mathsf{M}_{b_j}\mathsf{D}_ju \rangle$는 $\lVert u \rVert\lVert \mathsf{D}u \rVert$로 눌립니다. 이것을 $\frac{c}{2}\lVert \mathsf{D}u \rVert^2$과 $\lVert u \rVert^2$의 상수배로 나누어 보세요.
:::

:::hint
$\langle Tf, g \rangle$를 강압적인 형식으로 적어 보세요. $T^*g$가 어떤 방정식을 푸는지 보입니다.
:::

:::proof
**1의 증명.** $|b_j| \le \beta_j$, $|c_0| \le \gamma$인 실수를 잡고 $\beta = (\sum_j\beta_j^2)^{1/2}$이라 하자. 곱하는 작용소의 (3)과 (5)에 의해 $\langle \mathsf{D}u, \mathsf{M}_A\mathsf{D}u \rangle \ge c\lVert \mathsf{D}u \rVert^2$이고
$$
\begin{aligned}
\Bigl|\sum_{j=1}^{n}\langle u, \mathsf{M}_{b_j}\mathsf{D}_ju \rangle\Bigr| &\le \sum_{j=1}^{n}\beta_j\lVert u \rVert\,\lVert \mathsf{D}_ju \rVert \\
&\le \beta\lVert u \rVert\,\lVert \mathsf{D}u \rVert \\
&\le \frac{c}{2}\lVert \mathsf{D}u \rVert^2 + \frac{\beta^2}{2c}\lVert u \rVert^2
\end{aligned}
$$
이며 $|\langle u, \mathsf{M}_{c_0}u \rangle| \le \gamma\lVert u \rVert^2$이다. $K_0 = \frac{\beta^2}{2c} + \gamma$로 두면 된다.

**방정식을 작용소로 바꾸기.** $K = K_0 + 1$이라 하고 $a_K(v, u) = a(v, u) + K\langle v, u \rangle$로 둔다. $a_K$는 $\mathbf{H}^1_0(\Omega)$에서 유계이고, (1)에 의해 $a_K(u, u) \ge \frac{c}{2}\lVert \mathsf{D}u \rVert^2 + \lVert u \rVert^2$이므로 강압적이다. $g \in \mathbf{L}^2(\Omega)$이면 $v$를 $\langle v, g \rangle$로 보내는 것은 유계 범함수이므로, [[lax-milgram-theorem|랙스–밀그램 정리]]의 (3)에 의해
$$
a_K(v, Sg) = \langle v, g \rangle \quad (v \in \mathbf{H}^1_0(\Omega))
$$
인 $Sg \in \mathbf{H}^1_0(\Omega)$가 정확히 하나 있고 $S : \mathbf{L}^2(\Omega) \to \mathbf{H}^1_0(\Omega)$는 유계 작용소이다. 포함사상 $\mathbf{H}^1_0(\Omega) \to \mathbf{L}^2(\Omega)$는 [[rellich-theorem|렐리히 정리]]의 (1)에 의해 콤팩트 작용소이므로, $S$와 이은 $T : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(\Omega)$는 [[compact-operator|콤팩트 작용소]]의 (3)에 의해 콤팩트 작용소이다.

$u \in \mathbf{H}^1_0(\Omega)$가 $f$의 약한 해인 것은 모든 $v$에서 $a_K(v, u) = \langle v, f + Ku \rangle$라는 것, 곧 $u = S(f + Ku)$와 같은 말이다. $u \in \mathbf{L}^2(\Omega)$가 $u = T(f + Ku)$를 만족하면 $u$는 $T$의 상에 들므로 $\mathbf{H}^1_0(\Omega)$의 원소이다. 그러므로 $D = i - KT$($i$는 $\mathbf{L}^2(\Omega)$의 항등함수)로 두면
$$
\begin{aligned}
&u\text{가 } f\text{의 약한 해인 것은} \\
&\quad \text{정확히 } Du = Tf\text{일 때}
\end{aligned} \qquad (*)
$$
이고, 특히 $\mathcal{N} = \operatorname{Ker} D$이다.

**수반작용소.** $(v, u)$를 $a_K(u, v)$로 보내는 형식도 유계이고 강압적이므로, $g \in \mathbf{L}^2(\Omega)$마다 모든 $v \in \mathbf{H}^1_0(\Omega)$에서 $a_K(T'g, v) = \langle v, g \rangle$인 $T'g \in \mathbf{H}^1_0(\Omega)$가 정확히 하나 있다. $v = Tf$를 넣은 것과, $S$의 식에 $v = T'g$를 넣은 것을 견주면
$$
\langle Tf, g \rangle = a_K(T'g, Tf) = \langle T'g, f \rangle
$$
이므로 $T' = T^*$([[hilbert-space-adjoint|힐베르트 공간 사이의 수반작용소]])이다. $(*)$에서와 같은 까닭으로 $\mathcal{N}^* = \operatorname{Ker}(i - KT^*) = \operatorname{Ker} D^*$이다.

**2의 증명.** [[fredholm-alternative|프레드홀름 양자택일]]의 (1)과 (2)를 콤팩트 작용소 $KT$와 $\lambda = 1$에 쓴다. $\operatorname{Ker} D \ne \{0\}$이면 (ii)이고, 이때 약한 해에 $\mathcal{N}$의 원소를 더해도 약한 해이므로 (i)은 성립하지 않는다. $\operatorname{Ker} D = \{0\}$이면 $D$는 [[invertible-operators-and-neumann-series|가역]]이므로 $(*)$에 의해 모든 $f$에 대하여 약한 해 $u = D^{-1}Tf$가 정확히 하나 있다. $\lVert u \rVert \le \lVert D^{-1}T \rVert_{\mathrm{op}}\lVert f \rVert$이고 $u = S(f + Ku)$이므로 $\lVert u \rVert_{\mathbf{H}^1}$도 $\lVert f \rVert$의 상수배 이하이다.

**3의 증명.** 프레드홀름 양자택일의 (4)에 의해 두 핵의 차원은 유한하고 같다. 그 (5)와 $(*)$에 의해 약한 해가 있는 것은 정확히 모든 $z \in \mathcal{N}^*$에서 $\langle Tf, z \rangle = 0$일 때이다. $z \in \mathcal{N}^*$이면 $z = KT^*z$이므로 $\langle Tf, z \rangle = \langle f, T^*z \rangle = \frac{1}{K}\langle f, z \rangle$이다. 마지막 주장은 $a$가 둘째 자리에 대하여 선형이라는 데서 나온다.

**4의 증명.** $a(v, u) = \langle \mathsf{D}v, \mathsf{D}u \rangle - \mu\langle v, u \rangle$는 대칭이므로 $\mathcal{N} = \mathcal{N}^*$이고, 정의에 의해 $E_\mu(\Omega)$이다. 약한 해의 식에 $v = e_k$를 넣고 $\langle \mathsf{D}e_k, \mathsf{D}u \rangle = \lambda_k\langle e_k, u \rangle$를 쓰면 마지막 식이 나온다.

**5의 증명.** $u \in \mathcal{N}$이면 $0 = a(u, u) \ge c\lVert \mathsf{D}u \rVert^2$이므로 $\mathsf{D}u = 0$이고, [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에 의해 $u = 0$이다. 따라서 (2)의 (ii)가 성립하지 않는다.
:::

## 예시와 반례

:::example[정사각형에서 공명]
$\Omega = (0, 1)^2$이고 $\mu = 2\pi^2$이라 합니다. 이것은 가장 작은 디리클레 고윳값이고 $E_\mu(\Omega)$는 $e(x) = \sin(\pi x_1)\sin(\pi x_2)$가 생성하는 일차원 공간입니다. $-\operatorname{lap} u = 2\pi^2u + f$를 두 $f$에서 봅니다. 아래에서 식으로 적은 해가 약한 해라는 것은 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에서 나옵니다.

- $f = 1$이면 $\int_\Omega fe = \frac{4}{\pi^2} \ne 0$이므로 약한 해가 없습니다.
- $f(x) = \sin(2\pi x_1)\sin(\pi x_2)$이면 $\int_\Omega fe = 0$이므로 풀립니다. $-\operatorname{lap} f = 5\pi^2f$이므로 $u = \frac{1}{3\pi^2}f$가 해이고, 모든 해는 $\frac{1}{3\pi^2}f + se$($s$는 실수)입니다.
:::

:::example[일차항이 있으면 직교할 상대가 바뀐다]
$\Omega = (0, \pi)$에서 $-u'' + 2u' - 2u = f$, $u(0) = u(\pi) = 0$을 봅니다. $a(v, u) = \int_0^\pi(v'u' + 2vu' - 2vu)$입니다. $u = e^xw$로 바꾸면 왼쪽은 $e^x(-w'' - w)$이므로 동차 방정식은 구간 $(0, \pi)$의 디리클레 고윳값 $1$의 문제 $-w'' = w$가 됩니다. 그래서 $u(x) = e^x\sin x$가 $\mathcal{N}$을 생성합니다. 수반 문제는 $-z'' - 2z' - 2z = 0$이고, 마찬가지로 $z = e^{-x}w$로 바꾸면 $z(x) = e^{-x}\sin x$가 $\mathcal{N}^*$를 생성합니다. 그래서 풀릴 조건은
$$
\int_0^\pi f(x)\,e^{-x}\sin x\,dx = 0
$$
입니다. $f = 1$이면 왼쪽은 $\frac{1 + e^{-\pi}}{2}$이므로 풀리지 않습니다. $f(x) = 2\sin(2x) + 4\cos(2x)$는 $w(x) = \sin(2x)$를 왼쪽에 넣어 얻은 것이므로 풀리고, 위의 적분도 $0$입니다. 그러나 이 $f$와 $e^x\sin x$의 곱의 적분은 $0$이 아닙니다. 직교해야 하는 상대는 $\mathcal{N}$이 아니라 $\mathcal{N}^*$의 원소입니다.
:::

:::counterexample[해가 없는 오른쪽과 해가 여럿인 오른쪽이 함께 있다]
위의 정사각형에서 $f = 1$이면 해가 없고, $f = 0$이면 해가 무한히 많습니다. 어떤 $f$에서 해가 없다는 것과 다른 $f$에서 해가 여럿이라는 것은 같은 원인, 곧 $\mathcal{N} \ne \{0\}$에서 나옵니다. (2)의 (i)이 성립하는 방정식에서는 두 일이 모두 일어나지 않습니다.
:::

## 확인 질문

:::check[동차 방정식에 0 이 아닌 해가 없다는 것만 확인하면 존재까지 얻는가?]
그렇습니다. (2)에 의해 유일성이 존재를 줍니다. 존재를 직접 보이기 어려운 방정식에서 이것이 실제로 쓰는 길입니다. 예를 들어 $c_0 \ge 0$이고 일차항이 없으면 (5)처럼 $a(u, u) > 0$만 확인하면 됩니다.
:::

:::check[K 를 더 크게 잡으면 결론이 달라지는가?]
달라지지 않습니다. $K$는 증명에만 나오고 $\mathcal{N}$, $\mathcal{N}^*$, 약한 해의 정의에는 나오지 않습니다. $K$를 바꾸면 $T$도 바뀌지만 $(*)$의 동치는 그대로입니다.
:::
