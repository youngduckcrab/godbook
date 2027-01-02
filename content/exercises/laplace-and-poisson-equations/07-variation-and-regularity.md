---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[안쪽 벽을 막은 고리]
평면의 고리 $\Omega = \{x : 1 < \lVert x \rVert < 2\}$에서 $-\operatorname{lap}u = 1$이고, 안쪽 원에서 $\partial_\nu u = 0$, 바깥쪽 원에서 $\partial_\nu u = \eta$($\eta$는 상수)인 문제를 생각한다.

1. 약한 해가 있는 $\eta$를 모두 구하라.
2. 그 $\eta$에서 약한 해를 모두 구하라.
:::

:::solution
고리의 경계는 매끄럽고([[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (5)의 (ii)) 고리는 연결이다. 바깥쪽 단위법벡터는 바깥쪽 원에서 중심에서 멀어지는 방향, 안쪽 원에서 중심을 향하는 방향이다.

**1.** [[neumann-and-robin-problems-in-weak-form|매끄러운 영역의 노이만 문제와 로뱅 문제]]의 (1)에 의해 약한 해가 있는 것은 정확히 $\int_\Omega1 + \int_{\partial\Omega}h\,d\sigma = 0$일 때이다. 고리의 넓이는 $3\pi$이고 바깥쪽 원의 길이는 $4\pi$이므로 $3\pi + 4\pi\eta = 0$, 곧 $\eta = -\frac{3}{4}$이다.

**2.** 자료가 회전에 대해 변하지 않으므로 $u = \varphi(r)$로 찾는다. $(r\varphi')' = -r$에서 $r\varphi' = c - \frac{r^2}{2}$이고, 안쪽 원에서 $\partial_\nu u = -\varphi'(1) = 0$이므로 $c = \frac{1}{2}$이다. 따라서
$$
\begin{aligned}
\varphi'(r) &= \frac{1}{2r} - \frac{r}{2}, \\
\varphi(r) &= C + \frac{\ln r}{2} - \frac{r^2}{4}
\end{aligned}
$$
이다. 바깥쪽 원에서 $\varphi'(2) = \frac{1}{4} - 1 = -\frac{3}{4} = \eta$로 1과 맞는다.

이 $u$는 $\overline{\Omega}$를 포함하는 열린집합에서 매끄러우므로 같은 항목의 (4)에 의해 약한 해를 준다. (1)에 의해 두 약한 해의 차는 상수이므로, 약한 해 전체는 실수 $C$에 대한 위의 함수들이 주는 원소이다.
:::

:::exercise[로뱅 고윳값 하나를 손으로]
$\Omega = (0, 1)$이고 두 끝점에서 $\beta = \frac{\pi}{2}$라 하자. 가장 작은 로뱅 고윳값 $\lambda_1(\beta)$를 구하고, 같은 구간의 첫 노이만 고윳값, 첫 디리클레 고윳값과 견주어라.
:::

:::solution
**고유벡터는 매끄럽다.** $e \in \mathbf{H}^1(\Omega)$가 로뱅 고윳값 $\lambda$의 고유벡터라 하자. 경계에서 $0$인 시험함수만 넣으면 $e$는 $-e'' = \lambda e$를 약한 꼴로 만족한다. $e$를 주는 연속함수를 그대로 $e$로 쓰면 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (3)에 의해 $e$는 $[0, 1]$에서 두 번 연속미분가능하고 $-e'' = \lambda e$이다. [[neumann-and-robin-problems-in-weak-form|매끄러운 영역의 노이만 문제와 로뱅 문제]]의 (4)를 $f_0 = \lambda e$, $h_0 = 0$으로 쓰면 $e$가 고유벡터인 것은 정확히 이 방정식과
$$
\begin{aligned}
-e'(0) + \beta e(0) &= 0, \\
e'(1) + \beta e(1) &= 0
\end{aligned}
$$
을 만족하는 것이다.

**고윳값을 찾는다.** 같은 항목의 (3)의 (iv)에 의해 $\lambda > 0$이므로 $\lambda = k^2$, $k > 0$으로 쓴다. $t = x - \frac{1}{2}$라 하면 $e = A\cos(kt) + B\sin(kt)$이다. 두 끝의 조건을 더하고 빼면 짝함수 부분과 홀함수 부분이 나뉘어
$$
\begin{aligned}
A\Bigl(\beta\cos\frac{k}{2} - k\sin\frac{k}{2}\Bigr) &= 0, \\
B\Bigl(\beta\sin\frac{k}{2} + k\cos\frac{k}{2}\Bigr) &= 0
\end{aligned}
$$
이다.

$0 < k < \pi$이면 $\sin\frac{k}{2}$와 $\cos\frac{k}{2}$가 모두 양수이므로 둘째 줄에서 $B = 0$이다. $A \ne 0$이려면 $k\tan\frac{k}{2} = \beta$이어야 한다. 왼쪽은 $(0, \pi)$에서 순증가하고 $k = \frac{\pi}{2}$에서 $\frac{\pi}{2}\tan\frac{\pi}{4} = \frac{\pi}{2} = \beta$이다. 따라서 $(0, \pi)$에서 조건을 만족하는 $k$는 $\frac{\pi}{2}$뿐이고
$$
\begin{aligned}
\lambda_1(\beta) &= \frac{\pi^2}{4}, \\
e(x) &= \cos\Bigl(\frac{\pi}{2}\Bigl(x - \frac{1}{2}\Bigr)\Bigr)
\end{aligned}
$$
이다.

**견주기.** 첫 노이만 고윳값은 $0$, 첫 디리클레 고윳값은 $\pi^2$이므로 $0 < \frac{\pi^2}{4} < \pi^2$이다. 같은 항목의 (3)의 (iii)이 말하는 순서이다.
:::

:::exercise[조금 음수인 계수]
$\Omega$는 $\mathbb{R}^n$의 공집합이 아닌 유계 열린집합이고 $\lambda_1(\Omega)$는 첫 디리클레 고윳값이다. $c_0 : \Omega \to \mathbb{R}$는 유계이고 상자마다 적분가능하며, 실수 $m < \lambda_1(\Omega)$이 있어 $\Omega$에서 $c_0 \ge -m$이라 하자.

1. 모든 $f \in \mathbf{L}^2(\Omega)$에 대하여 $-\operatorname{lap}u + c_0u = f$의 경계에서 $0$인 약한 해가 정확히 하나 있음을 보여라.
2. $m = \lambda_1(\Omega)$까지 허락하면 결론이 거짓임을 보여라.
:::

:::solution
[[fredholm-alternative-for-elliptic-equations|타원형 방정식의 양자택일]]에서 $A$를 단위행렬, $b_j = 0$으로 둔다. 형식은 $a(v, u) = \langle \mathsf{D}v, \mathsf{D}u \rangle + \langle v, \mathsf{M}_{c_0}u \rangle$이다.

**1.** 그 항목의 (2)에 의해 $\mathcal{N} = \{0\}$만 보이면 된다. $u \in \mathcal{N}$이라 하자. $v = u$를 넣고 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (3)을 쓰면
$$
\begin{aligned}
0 = a(u, u) &= \lVert \mathsf{D}u \rVert^2 + \langle u, \mathsf{M}_{c_0}u \rangle \\
&\ge \lVert \mathsf{D}u \rVert^2 - m\lVert u \rVert^2
\end{aligned}
$$
이다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (1)의 (ii)에 의해 $\lVert \mathsf{D}u \rVert^2 \ge \lambda_1(\Omega)\lVert u \rVert^2$이므로 $0 \ge (\lambda_1(\Omega) - m)\lVert u \rVert^2$이다. 괄호가 양수이므로 $u = 0$이다.

양자택일의 (5)는 $c_0 \ge 0$일 때의 결론이다. 여기서는 음수인 계수도 $\lambda_1(\Omega)$까지는 견딘다. 영역을 반으로 줄이면 $\lambda_1$은 네 배가 되므로(디리클레 고윳값의 (2)) 견디는 폭도 네 배가 된다.

**2.** $c_0 = -\lambda_1(\Omega)$인 상수를 잡으면 $c_0 \ge -\lambda_1(\Omega)$이다. $\lambda_1(\Omega)$의 고유벡터 $e \ne 0$은 $\mathcal{N}$의 원소이므로 (2)의 (i)이 성립하지 않는다. 실제로 $f = e$의 약한 해 $u$가 있다면 $v = e$를 넣은 $a(e, u) = \langle e, e \rangle > 0$과, 고유벡터의 식에서 나오는 $a(e, u) = a(u, e) = 0$이 어긋난다.
:::

:::exercise[벽의 저항이 사라질 때]
$\Omega \subseteq \mathbb{R}^n$은 경계가 매끄러운 연결 유계 열린집합이고 $f_0 \in C^\infty(\overline{\Omega})$이다. $u_D$는 $-\operatorname{lap}u = f_0$이고 경계에서 $0$인 해, 양의 상수 $\beta$에 대하여 $u_\beta$는 $-\operatorname{lap}u = f_0$, $\partial_\nu u + \beta u = 0$인 로뱅 문제의 약한 해라 하자. $\kappa = -\partial_\nu u_D$로 두고 $w_\beta = u_\beta - J_\Omega u_D$라 하자.

1. 다음 두 부등식을 보여라.
   $$
   \begin{gathered}
   \lVert \operatorname{Trc} w_\beta \rVert \le \frac{\lVert J_{\partial\Omega}\kappa \rVert}{\beta}, \\
   \lVert \mathsf{D}w_\beta \rVert^2 \le \frac{\lVert J_{\partial\Omega}\kappa \rVert^2}{\beta}
   \end{gathered}
   $$
2. $\Omega = B(0, R)$이고 $f_0 = 1$일 때 1의 첫째 부등식이 등호임을 확인하라.
:::

:::solution
**1.** [[regularity-up-to-the-boundary|경계까지의 정칙성]]의 (2)를 $g = 0$으로 쓰면 $u_D$는 정확히 하나 있고 $C^\infty(\overline{\Omega})$의 원소이다. 따라서 $\kappa$는 $\partial\Omega$에서 연속이다. 경계에서 $u_D = 0$이므로 $\partial_\nu u_D + \beta u_D = -\kappa$이고, [[neumann-and-robin-problems-in-weak-form|매끄러운 영역의 노이만 문제와 로뱅 문제]]의 (4)에 의해 $J_\Omega u_D$는 $f = J_\Omega f_0$, $h = -J_{\partial\Omega}\kappa$인 로뱅 문제의 약한 해이다.

$u_\beta$의 식에서 이 식을 빼면 모든 $v \in \mathbf{H}^1(\Omega)$에서
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{D}w_\beta \rangle + \beta\langle \operatorname{Trc} v, \operatorname{Trc} w_\beta \rangle \\
&\quad = \langle \operatorname{Trc} v, J_{\partial\Omega}\kappa \rangle
\end{aligned}
$$
이다. $v = w_\beta$를 넣고 코시–슈바르츠 부등식을 쓰면
$$
\begin{aligned}
&\lVert \mathsf{D}w_\beta \rVert^2 + \beta\lVert \operatorname{Trc} w_\beta \rVert^2 \\
&\quad \le \lVert \operatorname{Trc} w_\beta \rVert\,\lVert J_{\partial\Omega}\kappa \rVert
\end{aligned}
$$
이다. 첫 항을 버리고 $\lVert \operatorname{Trc} w_\beta \rVert$로 나누면 첫째 부등식이다(이 값이 $0$이면 분명하다). 둘째 항을 버리고 첫째 부등식을 오른쪽에 넣으면 둘째 부등식이다.

$\beta \to \infty$이면 두 오른쪽이 $0$으로 간다. 벽의 저항 $\frac{1}{\beta}$이 사라지면, 기울기와 경계 자취로 잴 때 로뱅 문제의 해는 경계에서 $0$인 해로 간다.

**2.** $u_D = \frac{R^2 - \lVert x \rVert^2}{2n}$이고 $\kappa = \frac{R}{n}$이다. $u_D + \frac{R}{n\beta}$는 $-\operatorname{lap} = 1$을 만족하고 경계에서 $\partial_\nu + \beta$를 쓰면 $-\frac{R}{n} + \frac{R}{n} = 0$이므로, (4)와 (2)에 의해 이것이 $u_\beta$를 준다. 따라서 $w_\beta$는 상수 $\frac{R}{n\beta} = \frac{\kappa}{\beta}$이고 $\lVert \operatorname{Trc} w_\beta \rVert = \frac{1}{\beta}\lVert J_{\partial\Omega}\kappa \rVert$이다.
:::

:::exercise[꼭짓점이 정하는 오른쪽]
$\Omega = (0, 1)^2$이고 $c$는 실수이다. $\overline{\Omega}$에서 연속이고 $\Omega$에서 두 번 연속미분가능하며 $-\operatorname{lap}u = c$이고, 경계의 모든 점 $(x, y)$에서 $u = x^2$인 함수 $u$를 생각한다.

1. 모든 실수 $c$에서 그런 $u$가 정확히 하나 있음을 보여라.
2. $u \in C^2(\overline{\Omega})$인 $c$를 모두 구하라.
:::

:::solution
**1.** 정사각형의 여집합은 닫힌 반평면 넷의 합집합이므로 [[exterior-cone-condition|바깥 원뿔 조건]]의 (3)의 (ii)에 의해 모든 경계점이 정칙이다. 상수는 국소적으로 횔더 연속이므로 [[dirichlet-problem-for-continuous-data|연속인 자료의 디리클레 문제]]의 (2)에서 오른쪽을 $-c$로 두면 결론이다.

**2.** $u \in C^2(\overline{\Omega})$라 하자. 늘인 둘째 도함수도 $\partial_1\partial_1u$, $\partial_2\partial_2u$로 쓴다. 아랫변에서의 값을 먼저 본다.

$0 < y < 1$일 때 $x$의 함수 $u(x, y)$의 둘째 도함수는 $\partial_1\partial_1u(x, y)$이다. $y \to 0$이면 $u(x, y)$, $\partial_1u(x, y)$, $\partial_1\partial_1u(x, y)$가 $x \in [0, 1]$에 대하여 고르게 $u(x, 0)$, $\partial_1u(x, 0)$, $\partial_1\partial_1u(x, 0)$으로 간다. 콤팩트 집합에서 연속인 함수는 고르게 연속이기 때문이다. 그러므로 $u(x, 0) = x^2$의 둘째 도함수가 $\partial_1\partial_1u(x, 0)$이고 $\partial_1\partial_1u(x, 0) = 2$이다. 같은 방법으로 왼쪽 변에서 $u(0, y) = 0$이므로 $\partial_2\partial_2u(0, y) = 0$이다.

두 변이 만나는 $(0, 0)$에서는 두 식이 함께 성립하므로
$$
c = -\operatorname{lap}u(0, 0) = -(2 + 0) = -2
$$
이다. 거꾸로 $c = -2$이면 $u(x, y) = x^2$이 1의 하나뿐인 해이고 평면 전체에서 매끄럽다. 답은 $c = -2$뿐이다.

경계가 매끄러우면 [[regularity-up-to-the-boundary|경계까지의 정칙성]]의 (2)에 의해 어떤 $c$에서도 해가 경계까지 매끄럽다. 꼭짓점에서는 두 변의 자료가 둘째 도함수를 이미 다 정해 버려서, 방정식과 맞는 $c$가 하나만 남는다.
:::

:::exercise[가운데에서 계수가 뛰는 원판]
$\Omega = B(0, 1) \subseteq \mathbb{R}^2$이고 $q : \Omega \to \mathbb{R}$는 $x_1 > 0$에서 실수 $\alpha$, $x_1 \le 0$에서 $0$이라 하자. 경계에서 $0$인
$$
-\operatorname{lap}u + qu = 1
$$
의 해를 찾고 싶다.

1. 이 단원까지 배운 방법 가운데 무엇으로 이 문제의 뜻을 정하고 존재를 보일지 까닭과 함께 고르라. 두 번 연속미분가능한 해를 찾는 방법과 고유함수 전개, 변수분리는 왜 맞지 않는가?
2. $\alpha = 1$과 $\alpha = -5$에서 해가 정확히 하나 있음을 보여라.
3. $\alpha = -10$이면 같은 논증으로 무엇을 말할 수 있는가?
:::

:::solution
**1.** **고르기.** 계수가 유계일 뿐 연속이 아니므로 방정식을 약한 꼴로 읽고, 존재는 양자택일로 본다. 약한 꼴은 $q$를 곱한 것의 적분만 쓰고, 지름 $x_1 = 0$에서만 뛰는 $q$는 상자마다 적분가능하다. 양자택일은 $q$의 부호도 묻지 않는다.

- *두 번 연속미분가능한 해.* $\alpha \ne 0$이고 그런 $u$가 있다면 $qu = 1 + \operatorname{lap}u$는 $\Omega$에서 연속이다. 지름의 점에 오른쪽에서 다가간 극한은 $\alpha u$, 왼쪽에서 다가간 극한은 $0$이므로 $u$는 지름의 모든 점에서 $0$이어야 한다. 이런 특별한 일을 미리 기대할 수 없고, 고전적 해의 존재 정리도 이 방정식을 다루지 않는다.
- *고유함수 전개.* 원판의 고유함수는 $-\operatorname{lap}$의 것이다. $q$가 상수가 아니면 $qu$의 계수에 $u$의 계수가 모두 섞여, 계수마다 나누어 푸는 걸음이 막힌다.
- *변수분리.* 극좌표에서 $q$는 각에 따라 뛰어서, 방사형으로도 각의 곱으로도 나뉘지 않는다. 지름을 경계로 나누어 풀고 이어 붙이려면 지름에서의 값을 미지수로 더 두어야 한다.

**2.** $\alpha = 1$이면 $q \ge 0$이므로 [[fredholm-alternative-for-elliptic-equations|타원형 방정식의 양자택일]]의 (5)에 의해 약한 해가 정확히 하나 있다.

$\alpha = -5$이면 $q \ge -5$이다. [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (6)에 의해 $\lambda_1(\Omega) = j_{0,1}^2$이고, [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 (5)에 의해 이 값은 $5.76$보다 크다. 앞의 문제 "조금 음수인 계수"의 1을 $m = 5$로 쓰면 약한 해가 정확히 하나 있다.

**3.** $10 > \lambda_1(\Omega)$이므로 그 논증은 아무것도 말하지 않는다. 해가 없다는 뜻이 아니다. 양자택일의 (2)에 의해 모든 오른쪽에서 하나씩 풀리거나, 동차 방정식에 $0$이 아닌 해가 있거나 둘 중 하나이고, 어느 쪽인지는 따로 계산해야 안다.
:::
