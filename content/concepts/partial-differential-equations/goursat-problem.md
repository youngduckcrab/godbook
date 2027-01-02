---
title: 구르사 문제
title_en: The Goursat Problem
aliases: [특성 초깃값 문제, 특성선 위의 초깃값 문제, Goursat problem, characteristic initial value problem]
kind: theorem
field: partial-differential-equations
msc: ["35L20", "35L10", "35A01"]
level: grad
summary: 혼합 이계도함수가 주항인 선형 방정식은, 한 점에서 만나는 두 특성선 위의 값을 주면 직사각형 전체에서 해가 정확히 하나 있다. 혼합 이계도함수를 미지수로 놓고 바나흐 고정점 정리로 증명하며, 특성선 하나 위의 값만으로는 해가 정해지지 않음을 보인다.
requires: [partial-differential-equation, continuous-function-on-a-rectangle, continuity-of-parameter-integral, leibniz-integral-rule, fubini-theorem-on-a-rectangle, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, contraction-mapping, banach-fixed-point-theorem, complete-metric-space, space-of-bounded-functions-is-banach, exponential-function, laws-of-exponential-function, k-times-continuously-differentiable]
proof: full
sources:
  - ref: minucci-hyperbolic-equations-and-general-relativity
    loc: "1.5절, 식 (1.60) (p.19)과 특성 초깃값 문제 (p.20, p.25); 7.4절 Goursat problem for the Riemann function, 식 (7.54)–(7.56) (pp.206–208)"
    checked: original
    note: "방정식의 꼴과 문제의 이름이 여기에 있다. p.20 은 초깃값을 준 곡선이 두 특성선이 이루는 직각이 되면 두 조건을 줄 수 없고 두 특성선 위의 값만 준다고 말하며, 반례 '특성선 하나 위의 값만 준 문제'의 뒷부분이 이와 이어진다. 7.4절은 리만 함수의 문제를 두 특성선 위의 자료를 준 일계 연립방정식으로 바꾸고, 해의 존재와 유일성은 증명 없이 정리로 인용한다. 이 항목의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\xi_1 < \xi_2$, $\eta_1 < \eta_2$는 실수이고 $S = [\xi_1, \xi_2] \times [\eta_1, \eta_2]$이다. $S$의 점을 $(\xi, \eta)$로 쓴다. $S$의 변 위의 점에서 편도함수는 $S$ 안에서만 잰 한쪽 미분계수를 뜻한다. 적분의 아래 끝이 위 끝보다 크면 부호를 바꾼 적분으로 읽는다. $C(S)$는 연속함수 $S \to \mathbb{R}$ 전체이고, $C^1(S)$는 $\partial_1 w$, $\partial_2 w$가 $S$의 모든 점에서 있고 $w$, $\partial_1 w$, $\partial_2 w$가 연속인 $w : S \to \mathbb{R}$ 전체이다.

$w \in C^1(S)$이고 $\partial_2\partial_1 w$가 $S$의 모든 점에서 있으며 연속인 함수 $w$ 전체의 집합을 이 항목에서 $\mathcal{G}(S)$로 쓴다. 아래 (6)에 의해 이때 $\partial_1\partial_2 w$도 있고 $\partial_2\partial_1 w$와 같다.

**문제.** $a, b, q, h \in C(S)$이고 $P = (\xi_0, \eta_0)$은 $S$의 아무 점이다(변이나 꼭짓점이어도 된다). $\varphi : [\xi_1, \xi_2] \to \mathbb{R}$와 $\psi : [\eta_1, \eta_2] \to \mathbb{R}$는 연속미분가능하고 $\varphi(\xi_0) = \psi(\eta_0)$이다. $w \in \mathcal{G}(S)$에 대하여
$$
\begin{aligned}
\mathsf{L}w &= \partial_1\partial_2 w + a\,\partial_1 w \\
&\quad + b\,\partial_2 w + qw
\end{aligned}
$$
로 쓴다. $S$에서 $\mathsf{L}w = h$이고
$$
\begin{aligned}
w(\xi, \eta_0) &= \varphi(\xi) \quad (\xi_1 \le \xi \le \xi_2), \\
w(\xi_0, \eta) &= \psi(\eta) \quad (\eta_1 \le \eta \le \eta_2)
\end{aligned}
$$
인 $w \in \mathcal{G}(S)$를 찾는 문제를 **구르사 문제**(Goursat problem)라 한다. 직선 $\xi = \xi_0$과 $\eta = \eta_0$은 이 방정식의 특성선이다. 다음이 성립한다.

1. (**존재와 유일성**) 구르사 문제의 해 $w \in \mathcal{G}(S)$가 정확히 하나 있다.
2. (**크기**) $S$에서 $|a|$, $|b|$, $|q|$가 모두 $M$ 이하이고
   $$
   \begin{aligned}
   &h_0(\xi, \eta) \\
   &= h - a\,\varphi'(\xi) - b\,\psi'(\eta) \\
   &\ - q\,\bigl(\varphi(\xi) + \psi(\eta) - \varphi(\xi_0)\bigr)
   \end{aligned}
   $$
   라 하자($h$, $a$, $b$, $q$는 $(\xi, \eta)$에서의 값). $\mu = 6M + 1$, $\ell = (\xi_2 - \xi_1) + (\eta_2 - \eta_1)$이면 (1)의 해는 $S$에서
   $$
   |\partial_1\partial_2 w| \le 2e^{\mu\ell}\max_S|h_0|
   $$
   를 만족한다. 따라서 $M$과 $\ell$만으로 정해지는 실수 $C$가 있어 $S$에서 $|w|$, $|\partial_1 w|$, $|\partial_2 w|$는 모두 $C\bigl(\max|\varphi| + \max|\varphi'| + \max|\psi| + \max|\psi'| + \max|h|\bigr)$ 이하이다. 특히 $h = 0$, $\varphi = 0$, $\psi = 0$이면 $w = 0$이다.
3. (**매끄러움**) $a, b, q, h \in C^1(S)$이고 $\varphi$, $\psi$가 두 번 연속미분가능하면, (1)의 해의 이계 편도함수 네 개가 모두 $S$에서 있고 연속이다. 특히 $w$는 $S$의 안쪽에서 두 번 연속미분가능하다.
4. (**꼭짓점에서 만나는 두 변**) $P$가 $S$의 꼭짓점이면 (1)은 $P$에서 만나는 두 변 위의 값으로 해가 정해진다는 말이다. 네 꼭짓점 어느 것이어도 된다.
5. (**특성선 하나로는 정해지지 않는다**) $w \in \mathcal{G}(S)$가 $\mathsf{L}w = h$와 $w(\xi, \eta_0) = \varphi(\xi)$를 만족하면 $\theta(\xi) = \partial_2 w(\xi, \eta_0)$은 연속미분가능하고
   $$
   \begin{aligned}
   &\theta'(\xi) + b(\xi, \eta_0)\,\theta(\xi) \\
   &= (h - a\varphi' - q\varphi)(\xi, \eta_0)
   \end{aligned}
   $$
   이다. 그래서 $\eta = \eta_0$ 위의 $\partial_2 w$는 마음대로 줄 수 없고 한 점에서의 값으로 정해진다. 또 $\eta = \eta_0$ 위의 값이 $\varphi$인 $\mathsf{L}w = h$의 해 $w \in \mathcal{G}(S)$는 무한히 많다.
6. (**$\mathcal{G}(S)$의 원소의 꼴**) 함수 $w : S \to \mathbb{R}$가 $\mathcal{G}(S)$의 원소인 것은 정확히, 연속미분가능한 $\alpha : [\xi_1, \xi_2] \to \mathbb{R}$, $\beta : [\eta_1, \eta_2] \to \mathbb{R}$와 $\kappa \in C(S)$가 있어 $S$에서
   $$
   \begin{aligned}
   &w(\xi, \eta) = \alpha(\xi) + \beta(\eta) \\
   &\ + \int_{\xi_0}^{\xi}\Bigl(\int_{\eta_0}^{\eta}\kappa(\xi', \eta')\,d\eta'\Bigr)d\xi'
   \end{aligned}
   $$
   일 때이다. 이때 $\partial_1\partial_2 w$와 $\partial_2\partial_1 w$가 모두 있고 $\kappa$와 같다.
:::

:::english
Let $\xi_1 < \xi_2$ and $\eta_1 < \eta_2$ be real numbers and $S = [\xi_1, \xi_2] \times [\eta_1, \eta_2]$, with points written $(\xi, \eta)$. At points on the sides of $S$, partial derivatives are one-sided derivatives taken within $S$. An integral whose lower limit exceeds its upper limit is read with the sign reversed. $C(S)$ is the set of continuous functions $S \to \mathbb{R}$, and $C^1(S)$ is the set of $w : S \to \mathbb{R}$ for which $\partial_1 w$, $\partial_2 w$ exist at every point of $S$ and $w$, $\partial_1 w$, $\partial_2 w$ are continuous.

In this entry $\mathcal{G}(S)$ denotes the set of all $w \in C^1(S)$ for which $\partial_2\partial_1 w$ exists at every point of $S$ and is continuous. By (6) below, $\partial_1\partial_2 w$ then exists as well and equals $\partial_2\partial_1 w$.

**The problem.** Let $a, b, q, h \in C(S)$ and let $P = (\xi_0, \eta_0)$ be any point of $S$ (possibly on a side or a corner). Let $\varphi : [\xi_1, \xi_2] \to \mathbb{R}$ and $\psi : [\eta_1, \eta_2] \to \mathbb{R}$ be continuously differentiable with $\varphi(\xi_0) = \psi(\eta_0)$. For $w \in \mathcal{G}(S)$ write
$$
\begin{aligned}
\mathsf{L}w &= \partial_1\partial_2 w + a\,\partial_1 w \\
&\quad + b\,\partial_2 w + qw.
\end{aligned}
$$
The **Goursat problem** is to find $w \in \mathcal{G}(S)$ with $\mathsf{L}w = h$ on $S$ and
$$
\begin{aligned}
w(\xi, \eta_0) &= \varphi(\xi) \quad (\xi_1 \le \xi \le \xi_2), \\
w(\xi_0, \eta) &= \psi(\eta) \quad (\eta_1 \le \eta \le \eta_2).
\end{aligned}
$$
The lines $\xi = \xi_0$ and $\eta = \eta_0$ are characteristics of this equation. The following hold.

1. (**Existence and uniqueness**) The Goursat problem has exactly one solution $w \in \mathcal{G}(S)$.
2. (**Size**) Let $|a|$, $|b|$, $|q|$ be at most $M$ on $S$ and put
   $$
   \begin{aligned}
   &h_0(\xi, \eta) \\
   &= h - a\,\varphi'(\xi) - b\,\psi'(\eta) \\
   &\ - q\,\bigl(\varphi(\xi) + \psi(\eta) - \varphi(\xi_0)\bigr)
   \end{aligned}
   $$
   ($h$, $a$, $b$, $q$ evaluated at $(\xi, \eta)$). With $\mu = 6M + 1$ and $\ell = (\xi_2 - \xi_1) + (\eta_2 - \eta_1)$, the solution in (1) satisfies
   $$
   |\partial_1\partial_2 w| \le 2e^{\mu\ell}\max_S|h_0|
   $$
   on $S$. Hence there is a real number $C$ depending only on $M$ and $\ell$ such that $|w|$, $|\partial_1 w|$, $|\partial_2 w|$ are all at most $C\bigl(\max|\varphi| + \max|\varphi'| + \max|\psi| + \max|\psi'| + \max|h|\bigr)$ on $S$. In particular $w = 0$ if $h = 0$, $\varphi = 0$ and $\psi = 0$.
3. (**Smoothness**) If $a, b, q, h \in C^1(S)$ and $\varphi$, $\psi$ are twice continuously differentiable, then all four second partial derivatives of the solution in (1) exist and are continuous on $S$. In particular $w$ is twice continuously differentiable in the interior of $S$.
4. (**Two sides meeting at a corner**) If $P$ is a corner of $S$, (1) says that the solution is determined by its values on the two sides meeting at $P$. Any of the four corners will do.
5. (**One characteristic is not enough**) If $w \in \mathcal{G}(S)$ satisfies $\mathsf{L}w = h$ and $w(\xi, \eta_0) = \varphi(\xi)$, then $\theta(\xi) = \partial_2 w(\xi, \eta_0)$ is continuously differentiable and
   $$
   \begin{aligned}
   &\theta'(\xi) + b(\xi, \eta_0)\,\theta(\xi) \\
   &= (h - a\varphi' - q\varphi)(\xi, \eta_0).
   \end{aligned}
   $$
   So $\partial_2 w$ on $\eta = \eta_0$ cannot be prescribed freely; it is determined by its value at one point. Moreover there are infinitely many solutions $w \in \mathcal{G}(S)$ of $\mathsf{L}w = h$ whose values on $\eta = \eta_0$ are $\varphi$.
6. (**Form of the elements of $\mathcal{G}(S)$**) A function $w : S \to \mathbb{R}$ belongs to $\mathcal{G}(S)$ if and only if there are continuously differentiable $\alpha : [\xi_1, \xi_2] \to \mathbb{R}$, $\beta : [\eta_1, \eta_2] \to \mathbb{R}$ and $\kappa \in C(S)$ with
   $$
   \begin{aligned}
   &w(\xi, \eta) = \alpha(\xi) + \beta(\eta) \\
   &\ + \int_{\xi_0}^{\xi}\Bigl(\int_{\eta_0}^{\eta}\kappa(\xi', \eta')\,d\eta'\Bigr)d\xi'
   \end{aligned}
   $$
   on $S$. In that case both $\partial_1\partial_2 w$ and $\partial_2\partial_1 w$ exist and equal $\kappa$.
:::

## 직관

1차원 파동방정식은 좌표 $\xi = x + ct$, $\eta = x - ct$로 적으면 $\partial_1\partial_2 w = 0$이 되고, 낮은 차수의 항이 있으면 $\mathsf{L}w = h$ 꼴이 됩니다. 보통의 초깃값 문제는 특성선이 아닌 직선 $t = 0$ 위에서 값과 속도 두 가지를 줍니다. 구르사 문제는 자료를 특성선 위에 줍니다. 대신 특성선 두 개를 쓰고, 각각에 값 하나씩만 줍니다.

가장 간단한 $\partial_1\partial_2 w = 0$을 보면 까닭을 알 수 있습니다. 해는 $\alpha(\xi) + \beta(\eta)$이고, $\eta = \eta_0$ 위의 값은 $\alpha$를, $\xi = \xi_0$ 위의 값은 $\beta$를 (상수를 나누는 것을 빼고) 정합니다. 한 직선만으로는 나머지 하나가 남습니다. 낮은 차수의 항이 있으면 $\partial_1\partial_2 w$가 작은 직사각형을 적분할 때마다 조금씩 더해지는 보정이 되고, 그 보정을 되풀이하면 해로 수렴합니다.

이 이름은 복소해석의 구르사 정리와 같은 수학자에게서 왔지만 내용은 관계가 없습니다.

## 증명

:::idea
$w$ 대신 $\kappa = \partial_1\partial_2 w$를 미지수로 놓는다. $w$와 두 편도함수는 $\kappa$의 적분으로 적히므로 방정식은 연속함수의 공간에서 고정점 문제가 된다. 무게를 곱한 노름을 쓰면 직사각형의 크기와 관계없이 축소 사상이다.
:::

:::hint
$\mu > 0$이면 $\int_0^s e^{\mu s'}\,ds' \le e^{\mu s}/\mu$이다. 적분 한 번마다 $1/\mu$를 얻는다.
:::

:::hint
(3)에서는 $r = \partial_1 w$를 $\eta$에 대한 일계 선형 미분방정식의 해로 보고 공식을 적는다.
:::

:::proof
**(6).** $w$가 식의 꼴이라 하자. 안쪽 적분은 $(\xi', \eta)$의 연속함수이므로([[continuity-of-parameter-integral|매개변수 적분의 연속]]) [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]에 의해
$$
\partial_1 w(\xi, \eta) = \alpha'(\xi) + \int_{\eta_0}^{\eta}\kappa(\xi, \eta')\,d\eta'
$$
이고, 이것은 연속이며 $\partial_2\partial_1 w = \kappa$이다. [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)에 의해 반복 적분의 순서를 바꿀 수 있으므로 같은 까닭으로 $\partial_2 w(\xi, \eta) = \beta'(\eta) + \int_{\xi_0}^{\xi}\kappa(\xi', \eta)\,d\xi'$이고 $\partial_1\partial_2 w = \kappa$이다. 따라서 $w \in \mathcal{G}(S)$이다.

거꾸로 $w \in \mathcal{G}(S)$이고 $\kappa = \partial_2\partial_1 w$라 하자. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]을 $\eta$에 대해 쓰면 $\partial_1 w(\xi, \eta) = \partial_1 w(\xi, \eta_0) + \int_{\eta_0}^{\eta}\kappa(\xi, \eta')\,d\eta'$이고, $\xi$에 대해 한 번 더 쓰면
$$
\begin{aligned}
&w(\xi, \eta) = w(\xi_0, \eta) + w(\xi, \eta_0) \\
&\ - w(\xi_0, \eta_0) \\
&\ + \int_{\xi_0}^{\xi}\Bigl(\int_{\eta_0}^{\eta}\kappa\,d\eta'\Bigr)d\xi'
\end{aligned} \qquad (1)
$$
이다. $\alpha = w(\cdot, \eta_0)$, $\beta = w(\xi_0, \cdot) - w(\xi_0, \eta_0)$으로 두면 된다.

**(1).** (6)과 (1)식에 의해, 두 특성선 위의 값이 $\varphi$, $\psi$인 $w \in \mathcal{G}(S)$는 $\kappa \in C(S)$와 일대일로 대응하고
$$
\begin{aligned}
&w = \varphi(\xi) + \psi(\eta) - \varphi(\xi_0) \\
&\quad + \int_{\xi_0}^{\xi}\Bigl(\int_{\eta_0}^{\eta}\kappa\,d\eta'\Bigr)d\xi', \\
&\partial_1 w = \varphi'(\xi) \\
&\quad + \int_{\eta_0}^{\eta}\kappa(\xi, \eta')\,d\eta', \\
&\partial_2 w = \psi'(\eta) \\
&\quad + \int_{\xi_0}^{\xi}\kappa(\xi', \eta)\,d\xi'
\end{aligned} \qquad (2)
$$
이다. 이 $w$, $\partial_1 w$, $\partial_2 w$에 대하여 $\mathsf{T}\kappa = h - a\,\partial_1 w - b\,\partial_2 w - qw$라 하면 $\mathsf{T} : C(S) \to C(S)$이고, $w$가 구르사 문제의 해인 것은 정확히 $\mathsf{T}\kappa = \kappa$일 때이다. $\mathsf{T}0 = h_0$이다.

$M$과 $\mu = 6M + 1$을 (2)에서처럼 잡고 $d(\xi, \eta) = |\xi - \xi_0| + |\eta - \eta_0|$,
$$
\lVert \kappa \rVert_\mu = \max_S e^{-\mu d}|\kappa|
$$
라 하자. $0 \le d \le \ell$이므로 $e^{-\mu\ell}\max_S|\kappa| \le \lVert \kappa \rVert_\mu \le \max_S|\kappa|$이다. $C(S)$는 최댓값 노름으로 완비이므로([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (4)) $\lVert\cdot\rVert_\mu$가 정하는 거리로도 완비이다([[complete-metric-space|완비 거리공간]]의 (5)).

$\kappa, \tilde{\kappa} \in C(S)$이고 $N = \lVert \kappa - \tilde{\kappa} \rVert_\mu$라 하자. $|\kappa - \tilde{\kappa}| \le Ne^{\mu d}$이고 $\int_0^s e^{\mu s'}\,ds' \le e^{\mu s}/\mu$이므로, $\kappa - \tilde{\kappa}$를 $\eta$로 또는 $\xi$로 적분한 것의 절댓값은 $Ne^{\mu d}/\mu$ 이하이고 두 번 적분한 것은 $Ne^{\mu d}/\mu^2$ 이하이다. 그래서
$$
\begin{aligned}
&\lVert \mathsf{T}\kappa - \mathsf{T}\tilde{\kappa} \rVert_\mu \\
&\quad \le M\Bigl(\frac{2}{\mu} + \frac{1}{\mu^2}\Bigr)N \\
&\quad \le \frac{3M}{\mu}N \le \frac12N
\end{aligned}
$$
이다($\mu \ge 1$). $\mathsf{T}$는 [[contraction-mapping|축소 사상]]이므로 [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 고정점이 정확히 하나 있다.

**(2).** 고정점 $\kappa$에 대하여 $\lVert \kappa \rVert_\mu \le \lVert \mathsf{T}\kappa - \mathsf{T}0 \rVert_\mu + \lVert h_0 \rVert_\mu \le \frac12\lVert \kappa \rVert_\mu + \max_S|h_0|$이므로 $\lVert \kappa \rVert_\mu \le 2\max_S|h_0|$이고, $|\kappa| \le e^{\mu\ell}\lVert \kappa \rVert_\mu$이다. 진술의 괄호 안의 합을 $B$라 하면 $|\varphi(\xi_0)| \le \max|\varphi|$이므로 $|h_0| \le (1 + 2M)B$이고 $|\kappa| \le 2e^{\mu\ell}(1 + 2M)B$이다. (2)식에서 $|w| \le 2B + \ell^2\max|\kappa|$이고 $|\partial_1 w|$와 $|\partial_2 w|$는 $B + \ell\max|\kappa|$ 이하이므로 $C$를 잡을 수 있다. 자료가 모두 $0$이면 $B = 0$이므로 $w = 0$이다.

**(3).** $r = \partial_1 w$라 하자. 방정식은 $\partial_2 r + ar = g$, $g = h - b\,\partial_2 w - qw$이다. $A(\xi, \eta) = \int_{\eta_0}^{\eta}a(\xi, \eta')\,d\eta'$로 두면 $\partial_2(e^Ar) = e^Ag$이고 $r(\xi, \eta_0) = \varphi'(\xi)$이므로
$$
\begin{aligned}
&r(\xi, \eta) = e^{-A(\xi, \eta)}\Bigl(\varphi'(\xi) \\
&\quad + \int_{\eta_0}^{\eta}e^{A(\xi, \eta')}g(\xi, \eta')\,d\eta'\Bigr)
\end{aligned}
$$
이다. $a \in C^1(S)$이므로 [[leibniz-integral-rule|라이프니츠 적분 규칙]]의 (1)에 의해 $\partial_1 A = \int_{\eta_0}^{\eta}\partial_1 a\,d\eta'$이 있고 연속이다. $g$에서는 $h$, $b$, $q$가 $C^1(S)$의 원소이고 $\partial_1\partial_2 w = \kappa$와 $\partial_1 w$가 연속이므로 $\partial_1 g$가 있고 연속이다. $\varphi'$도 연속미분가능하므로 같은 규칙에 의해 $\partial_1 r = \partial_1\partial_1 w$가 있고 연속이다. $\xi$와 $\eta$, $a$와 $b$, $\varphi$와 $\psi$의 구실을 바꾸면 $\partial_2\partial_2 w$도 있고 연속이다. 나머지 두 이계 편도함수는 $\kappa$이다. 안쪽에서 두 번 연속미분가능하다는 것은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 뜻이다.

**(4).** (1)에서 $P$를 꼭짓점으로 잡은 것이다.

**(5).** $\mathsf{L}w = h$를 $\eta = \eta_0$에서 적으면 $\partial_1 w(\xi, \eta_0) = \varphi'(\xi)$이므로 $\theta' + b\theta = h - a\varphi' - q\varphi$이다. 오른쪽과 $b\theta$가 연속이므로 $\theta$는 연속미분가능하다. 이것은 일계 선형 방정식이어서 한 점에서의 값이 $\theta$를 정한다. 또 $\psi(\eta) = \varphi(\xi_0) + m(\eta - \eta_0)$은 실수 $m$마다 (1)의 가정을 만족하고, 서로 다른 $m$의 해는 $\xi = \xi_0$ 위의 값이 다르므로 서로 다르다.
:::

## 예시와 반례

:::example[상수 계수에서 되풀이로 얻는 급수]
$S = [0, 1] \times [0, 1]$, $P = (0, 0)$이고 $\partial_1\partial_2 w = w$, $\varphi = \psi = 1$이라 합시다. $\partial_1\partial_2 w$를 차례로 $0$, $1$, $1 + \xi\eta$로 고쳐 가면 $w$는 $1$, $1 + \xi\eta$, $1 + \xi\eta + \frac14\xi^2\eta^2$이 되고, 해는
$$
w(\xi, \eta) = \sum_{k=0}^{\infty}\frac{(\xi\eta)^k}{(k!)^2}
$$
입니다. $k$번째 항을 $\xi$와 $\eta$로 한 번씩 미분하면 $k^2(\xi\eta)^{k-1}/(k!)^2 = (\xi\eta)^{k-1}/((k-1)!)^2$이므로 $k - 1$번째 항이 됩니다.
:::

:::counterexample[특성선 하나 위의 값만 준 문제]
$S = [0, 1] \times [0, 1]$에서 $\partial_1\partial_2 w = 0$을 $w(\xi, 0) = 0$이라는 조건만으로 풀면 $w = \eta$, $w = \eta^2$, $w = \sin\eta$가 모두 해입니다. 여기에 $\partial_2 w(\xi, 0) = \xi$를 더하면 이번에는 해가 없습니다. 방정식이 $\partial_2 w(\xi, 0)$은 $\xi$에 따르지 않아야 한다고 요구하기 때문입니다. 특성선 위에서는 값과 미분계수를 함께 줄 수 없습니다.
:::

## 확인 질문

:::check[$a$, $b$, $q$, $h$가 연속이기만 하면 해 $w$는 두 번 연속미분가능합니까?]
그렇지 않을 수 있습니다. $a = b = q = h = 0$이고 $\varphi$가 연속미분가능하지만 두 번 미분가능하지 않으면 $w(\xi, \eta) = \varphi(\xi) + \psi(\eta) - \varphi(\xi_0)$에는 $\partial_1\partial_1 w$가 없는 점이 있습니다. 그래도 $w$는 $\mathcal{G}(S)$의 원소이고 방정식은 뜻을 갖습니다. 방정식에 나오는 이계도함수가 $\partial_1\partial_2 w$뿐이기 때문입니다.
:::

:::check[두 특성선이 만나는 점에서 $\varphi(\xi_0) = \psi(\eta_0)$이라는 조건 말고 도함수에 대한 조건은 왜 필요 없습니까?]
$\varphi'$은 $\partial_1 w$를, $\psi'$은 $\partial_2 w$를 정하므로 두 도함수는 서로 다른 방향의 것입니다. 같은 양을 두 번 정하는 일이 없어 맞출 것이 없습니다. 점 $P$에서의 $\partial_1\partial_2 w$는 자료가 아니라 방정식이 정합니다.
:::
