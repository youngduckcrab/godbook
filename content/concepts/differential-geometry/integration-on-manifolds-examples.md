---
title: 다양체 위의 적분의 예
title_en: "Examples of Integration on Manifolds"
aliases: ["구면의 부피형식", "구면의 부피", "콤팩트 리 군의 불변 적분", "원환면 위의 적분", "volume of spheres", "invariant integration on a compact Lie group"]
kind: theorem
field: differential-geometry
msc: ["58C35", "22E30", "57R99"]
level: grad
summary: "스토크스 정리와 부피형식을 구면, 원환면, 콤팩트 리 군에 쓴다. 구면의 부피를 공의 부피에서 얻고, 콤팩트 다양체의 부피형식은 다른 형식의 외미분이 아님을 보이며, 콤팩트 리 군에서 왼쪽 불변 형식의 적분이 오른쪽으로 옮겨도 바뀌지 않음을 증명한다."
requires: [stokes-theorem-on-a-manifold, riemannian-volume-form, integral-of-a-form-on-a-manifold, abstract-oriented-manifold, smooth-orientation-double-cover, differential-form-on-a-manifold, quotient-by-a-free-action, lie-group, invariant-forms-on-a-lie-group, volume-of-the-n-ball, unit-sphere-in-rn]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Integrals on manifolds; Stokes' Theorem, 10-integration.tex:546–603, 831–889"
    checked: original
    note: "구면의 부피형식은 546–589행의 연습문제와 같은 형식이다. 출처는 가우스 적분으로 부피를 구하게 하고, 여기서는 831–839행의 연습문제처럼 공에 스토크스 정리를 쓴다. 적분이 0이 아닌 닫힌 형식이 완전하지 않다는 것은 878–885행의 따름정리이고, 불변 부피형식에 대한 적분의 불변은 591–603행이다."
  - ref: alexandrino-bettiol-lie-groups
    loc: "Proposition 2.17, p. 33–34"
    checked: original
    note: "콤팩트 리 군에서 오른쪽 불변 부피형식으로 함수를 적분하고, 오른쪽 이동을 해도 적분이 같다는 것을 양쪽 불변 계량을 만드는 데 쓴다. (5)의 (iii)의 절반과 같은 계산이고 왼쪽과 오른쪽이 바뀌어 있다."
  - ref: rossetti-differentiable-manifolds
    loc: "Poincaré Duality, Differentiable Manifolds.tex:3641–3643"
    checked: original
    note: "원환면에서 두 각의 형식을 곱한 것을 적분하는 계산이 있다. (4)의 2차원인 경우와 예시 '원환면의 부피와 직사각형'의 부피형식은 그 형식의 상수배이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
적분은 [[integral-of-a-form-on-a-manifold|다양체 위의 적분]], 부피형식과 방향은 [[abstract-oriented-manifold|추상 다양체의 방향과 부피형식]], 부피 $\operatorname{Vol}_g$는 [[riemannian-volume-form|리만 부피형식과 발산 정리]]의 것이고, $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]]의 반지름 $1$인 닫힌 공의 부피이다. $n \ge 0$일 때 [[unit-sphere-in-rn|단위구면]] $\mathbb{S}^n$에 표준 방향을 주고, 포함사상 $\mathbb{S}^n \to \mathbb{R}^{n+1}$로 당긴 형식
$$
\begin{aligned}
&\omega_n = \sum_{i=1}^{n+1} (-1)^{i-1} x_i \\
&\quad dx_1 \wedge \dots \wedge \widehat{dx_i} \wedge \dots \wedge dx_{n+1}
\end{aligned}
$$
을 둔다. $n = 0$이면 $\omega_0 = x_1$이다.

다음이 성립한다.

1. (구면의 부피) $\omega_n$은 $\mathbb{R}^{n+1}$의 표준내적을 제한한 계량의 리만 부피형식이고
   $$
   \int_{\mathbb{S}^n} \omega_n = (n + 1)\,\kappa_{n+1}
   $$
   이다. $n = 0, 1, 2, 3$이면 차례로 $2$, $2\pi$, $4\pi$, $2\pi^2$이다.
2. (부피형식은 외미분이 아니다) $M$이 공집합이 아니고 콤팩트하며 방향이 있고 경계가 없는 $m$차원 다양체이고 $m \ge 1$이라 하자. $\mu$가 $M$의 부피형식이면 $\mu = d\eta$인 $\eta \in \Omega^{m-1}(M)$은 없다.
3. (대척 사상) $a(x) = -x$이면 $a^*\omega_n = (-1)^{n+1}\omega_n$이다. $f \in C^\infty(\mathbb{S}^n)$이 모든 $x$에서 $f(-x) = -f(x)$이면 $\int_{\mathbb{S}^n} f\omega_n = 0$이다.
4. (원환면) $n \ge 1$이고 $q : \mathbb{R}^n \to T^n = \mathbb{Z}^n \backslash \mathbb{R}^n$이 평행이동의 작용으로 나눈 [[quotient-by-a-free-action|몫다양체]]의 몫사상이라 하자.
   - (i) $q^*\theta_i = dx_i$인 $\theta_i \in \Omega^1(T^n)$이 꼭 하나 있고 $d\theta_i = 0$이다. $\theta_1 \wedge \dots \wedge \theta_n$은 부피형식이고, 이것이 정하는 방향에 대하여 $f \in C^\infty(T^n)$이면
     $$
     \begin{aligned}
     &\int_{T^n} f\,\theta_1 \wedge \dots \wedge \theta_n \\
     &\quad = \int_{[0,1]^n} f \circ q
     \end{aligned}
     $$
     이다.
   - (ii) $1 \le k \le n$이고 $I = \{i_1 < \dots < i_k\}$마다 $\theta_I = \theta_{i_1} \wedge \dots \wedge \theta_{i_k}$라 하자. 실수 $c_I$ 가운데 $0$이 아닌 것이 있으면 $\sum_I c_I\theta_I$는 $T^n$의 어떤 $k - 1$-형식의 외미분도 아니다.
5. (콤팩트 리 군) $G$가 콤팩트한 $n$차원 [[lie-group|리 군]]이라 하자.
   - (i) 스스로 정하는 방향에 대하여 $\int_G \omega = 1$인 왼쪽 불변 부피형식 $\omega$는 정확히 둘이고, 하나는 다른 하나의 $-1$배이다. 아래에서 $\omega$는 이 가운데 하나이고 $G$에 $\omega$가 정하는 방향을 준다.
   - (ii) 모든 $g \in G$에서 $R_g^*\omega = \omega$이거나 $R_g^*\omega = -\omega$이다. $G$가 연결이면 늘 $R_g^*\omega = \omega$이다.
   - (iii) 모든 $f \in C^\infty(G)$와 $g \in G$에서
     $$
     \begin{aligned}
     &\int_G (f \circ L_g)\,\omega \\
     &\quad = \int_G f\omega \\
     &\quad = \int_G (f \circ R_g)\,\omega
     \end{aligned}
     $$
     이다.
:::

:::english
Let $\omega_n$ be the pullback to $\mathbb{S}^n$ of $\sum_i (-1)^{i-1}x_i\,dx_1 \wedge \dots \wedge \widehat{dx_i} \wedge \dots \wedge dx_{n+1}$, and let $\kappa_n$ be the volume of the unit ball in $\mathbb{R}^n$.

1. (Spheres) $\omega_n$ is the Riemannian volume form of $\mathbb{S}^n$ and $\int_{\mathbb{S}^n} \omega_n = (n + 1)\kappa_{n+1}$.
2. (Volume forms are not exterior derivatives) A volume form on a nonempty compact oriented manifold of dimension $m \ge 1$ without boundary is not $d\eta$ for any $\eta$.
3. (Antipodal map) $a^*\omega_n = (-1)^{n+1}\omega_n$, and $\int_{\mathbb{S}^n} f\omega_n = 0$ for odd $f$.
4. (Tori) The forms $dx_i$ descend to closed forms $\theta_i$ on $T^n = \mathbb{Z}^n \backslash \mathbb{R}^n$, integrals over $T^n$ are integrals over $[0, 1]^n$, and no nonzero real combination of the forms $\theta_I$ with $|I| = k \ge 1$ is an exterior derivative.
5. (Compact Lie groups) A compact Lie group has exactly two left-invariant volume forms with integral $1$ for the orientation they define, and they differ by sign. Right translations preserve it up to sign, and preserve it if $G$ is connected. Integration of functions against it is invariant under left and right translations.
:::

## 직관

스토크스 정리는 두 방향으로 쓰입니다. 경계 위의 적분을 안쪽의 쉬운 적분으로 바꾸는 것이 하나입니다. 구면의 부피는 공 안에서 상수 $n + 1$을 적분한 값입니다. 경계가 없는 다양체에서 외미분의 적분이 $0$이라는 것을 써서 어떤 형식이 외미분이 아님을 보이는 것이 다른 하나입니다. 적분이 $0$이 아니면 외미분일 수 없습니다.

콤팩트 리 군에서는 왼쪽으로 옮겨도 바뀌지 않는 부피를 항등원에서 정해 퍼뜨립니다. 오른쪽으로 옮기면 이 부피는 상수배가 됩니다. 전체 부피가 유한하고 옮겨도 전체는 그대로이므로 그 상수는 크기가 $1$일 수밖에 없습니다. 콤팩트하다는 가정이 여기에 쓰입니다.

## 증명

:::idea
(1)은 공에서의 스토크스 정리, (2)와 (4)는 적분이 $0$이 아닌 형식은 외미분이 아니라는 것, (5)는 전체의 적분을 두 가지로 계산해 상수의 크기를 정하는 것이다.
:::

:::hint
(5)에서 $R_g^*\omega$는 왼쪽 불변인가? 왼쪽 불변인 $n$-형식은 몇 차원의 공간을 이루는가?
:::

:::proof
**(1).** $x \in \mathbb{S}^n$에서 $(\omega_n)_x(w_1, \dots, w_n) = \det[x\ w_1\ \cdots\ w_n]$이다. 닫힌 공 $D = C(0, 1) \subseteq \mathbb{R}^{n+1}$의 경계에서 $x$는 단위 바깥쪽 법벡터이므로 리만 부피형식의 (4)에 의해 $\omega_n$은 $\mathbb{S}^n$의 리만 부피형식이다. $\mathbb{R}^{n+1}$에서 $\omega_n$을 정의하는 식을 $\eta$라 하면 $d\eta = (n + 1)\,dx_1 \wedge \dots \wedge dx_{n+1}$이다. [[stokes-theorem-on-a-manifold|다양체 위의 스토크스 정리]]의 (1)과 적분의 (3)의 (ii)에 의해
$$
\int_{\mathbb{S}^n} \omega_n = \int_D d\eta = (n + 1)\,\kappa_{n+1}
$$
이다. n차원 공의 부피의 (2)와 (3)에 의해 $\kappa_1 = 2$, $\kappa_2 = \pi$, $\kappa_3 = \frac{4\pi}{3}$, $\kappa_4 = \frac{\pi^2}{2}$이다.

**(2).** $\mu$가 정하는 방향을 주면 적분의 (2)의 (iv)에 의해 $\int_M \mu > 0$이다. $\mu = d\eta$이면 $M$이 콤팩트하므로 스토크스 정리의 (2)에 의해 적분이 $0$이다.

**(3).** $(a^*\omega_n)_x(w_1, \dots, w_n) = \det[-x\ {-w_1}\ \cdots\ {-w_n}]$이고 인수 $-1$이 $n + 1$개 나온다. $a^*(f\omega_n) = (f \circ a)\,a^*\omega_n = (-1)^{n}f\omega_n$이다. [[smooth-orientation-double-cover|방향을 모은 두 겹 피복]]의 (6)에서처럼 $a$의 부호는 $(-1)^{n+1}$이고 $n = 0$일 때도 그렇다. 적분의 (2)의 (ii)에 의해 $(-1)^n\int f\omega_n = (-1)^{n+1}\int f\omega_n$이므로 $\int f\omega_n = 0$이다.

**(4).** (i) $q$는 전사인 국소 미분동형이므로 $\theta_i$는 많아야 하나이다. $dx_i$는 정수벡터만큼의 평행이동으로 당겨도 그대로이므로, $q$가 미분동형인 작은 열린집합에서 $dx_i$를 옮긴 형식들은 겹치는 곳에서 같다. $q^*d\theta_i = d(dx_i) = 0$이므로 $d\theta_i = 0$이다. $q^*(\theta_1 \wedge \dots \wedge \theta_n) = dx_1 \wedge \dots \wedge dx_n$이므로 $\theta_1 \wedge \dots \wedge \theta_n$은 부피형식이고 $q$는 방향을 지킨다. $c = q|_{[0,1]^n}$은 전사이고 $(0, 1)^n$에서 단사이며 미분이 동형사상이다. 적분의 (4)를 $c$ 하나에 쓴다. 여기서 $h = f \circ q$이고 $\varepsilon = 1$이다.

(ii) $J = \{j_1 < \dots < j_k\}$이고 $c_J \ne 0$이라 하자. $e_1, \dots, e_k$를 $e_{j_1}, \dots, e_{j_k}$로 보내는 선형사상 $\mathbb{R}^k \to \mathbb{R}^n$은 $\mathbb{Z}^k$를 $\mathbb{Z}^n$으로 보내므로 매끄러운 사상 $\iota_J : T^k \to T^n$을 준다. $\iota_J^*\theta_{j_l} = \theta_l$이고 $i \notin J$이면 $\iota_J^*\theta_i = 0$이므로, $\iota_J^*\sum_I c_I\theta_I = c_J\,\theta_1 \wedge \dots \wedge \theta_k$이고 그 적분은 (i)에 의해 $c_J \ne 0$이다. $\sum_I c_I\theta_I = d\eta$이면 이것은 $d(\iota_J^*\eta)$이므로 스토크스 정리의 (2)에 의해 적분이 $0$이 되어 모순이다.

**(5).** $G$는 공집합이 아니다. [[invariant-forms-on-a-lie-group|리 군의 불변 형식과 마우러–카르탕 방정식]]의 (1)의 (ii)에 의해 왼쪽 불변 $n$-형식의 공간은 $1$차원이고 $0$이 아닌 원소는 부피형식이다.

(i) 그런 부피형식 $\omega'$ 하나와 그것이 정하는 방향에 대하여 $A = \int_G \omega'$이라 하면 $A > 0$이다. $c \ne 0$일 때 $c\omega'$의 적분은, $c\omega'$이 정하는 방향이 $c < 0$이면 반대로 바뀌므로, $|c|A$이다. 이것이 $1$인 것은 $c = \pm A^{-1}$일 때이다.

(ii) $L_h \circ R_g = R_g \circ L_h$이므로 $L_h^*R_g^*\omega = R_g^*L_h^*\omega = R_g^*\omega$이다. 곧 $R_g^*\omega$는 왼쪽 불변이고 $R_g^*\omega = \lambda(g)\omega$인 실수 $\lambda(g) \ne 0$이 있다. 미분동형 $R_g$의 부호는 $\lambda(g)$의 부호이다. 적분의 (2)의 (ii)에 의해
$$
\begin{aligned}
\lambda(g)\int_G \omega &= \int_G R_g^*\omega \\
&= \operatorname{sgn} \lambda(g)\int_G \omega
\end{aligned}
$$
이고 $\int_G \omega > 0$이므로 $\lambda(g) = \pm 1$이다. $\omega_e(v_1, \dots, v_n) = 1$인 $v_i \in \mathfrak{g}$를 잡으면 $\lambda(g) = \omega_g(d_eR_g(v_1), \dots, d_eR_g(v_n))$이고 이것은 $g$의 연속함수이다. $\lambda(e) = 1$이므로 $G$가 연결이면 $\lambda$는 늘 $1$이다.

(iii) $L_g^*(f\omega) = (f \circ L_g)\,\omega$이고 $L_g$는 방향을 지킨다. $R_g^*(f\omega) = \lambda(g)\,(f \circ R_g)\,\omega$이고 $R_g$의 부호가 $\lambda(g)$이므로 적분의 (2)의 (ii)에 의해 $\lambda(g)\int_G (f \circ R_g)\,\omega = \lambda(g)\int_G f\omega$이다.
:::

## 예시와 반례

:::example[원환면의 부피와 직사각형]
$T^2$에서 $\int_{T^2} \theta_1 \wedge \theta_2 = 1$입니다. $f$가 $q$로 당겨 $\cos 2\pi x$이면 $\int_{T^2} f\,\theta_1 \wedge \theta_2 = \int_0^1 \cos 2\pi x\,dx = 0$입니다. $\theta_1$은 닫힌 형식이고 차트에서는 함수의 미분이지만, 그 함수들을 모아 $T^2$ 전체의 함수로 만들 수는 없습니다. $x$가 $1$만큼 커지면 제자리로 돌아오기 때문입니다.
:::

:::counterexample[$O(2)$에서는 부호가 바뀐다]
$O(2)$는 콤팩트한 $1$차원 리 군이고 연결이 아닙니다. $v$가 $2 \times 2$ 반대칭행렬이고 $r = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이면 $d_eR_r(v) = vr = r(r^{-1}vr) = r(-v)$입니다. 왼쪽 불변 형식 $\omega$에 대하여 $(R_r^*\omega)_e(v) = \omega_r(r(-v)) = -\omega_e(v)$이므로 $R_r^*\omega = -\omega$입니다. 함수의 적분은 (5)의 (iii)에 의해 그래도 오른쪽 이동에 불변입니다.
:::

:::counterexample[콤팩트하지 않은 리 군]
$G = \{(s, t) : s > 0\}$에 곱 $(s, t)(s', t') = (ss', st' + t)$를 주면 리 군입니다. $L_{(s,t)}$의 야코비 행렬식은 $s^2$이므로 $\omega = s^{-2}\,ds \wedge dt$는 왼쪽 불변입니다. $g = (s_0, t_0)$에서 $R_g$는 $(s, t)$를 $(ss_0, st_0 + t)$로 보내고 야코비 행렬식이 $s_0$이므로 $R_g^*\omega = s_0^{-2}s^{-2} \cdot s_0\,ds \wedge dt = s_0^{-1}\omega$입니다. $s_0 \ne 1$이면 크기가 바뀝니다. 콤팩트하지 않아 전체의 적분을 견줄 수 없습니다.
:::

## 확인 질문

:::check[$n \ge 1$일 때 $\mathbb{S}^n$ 위의 형식 $\omega_n$은 닫힌 형식인가? 함수 $f$를 곱한 $f\omega_n$은 언제 외미분이 아니라고 말할 수 있는가?]
$n + 1$-형식은 모두 $0$이므로 $\omega_n$과 $f\omega_n$은 닫힌 형식입니다. $\int_{\mathbb{S}^n} f\omega_n \ne 0$이면 외미분이 아닙니다. 적분이 $0$일 때는 이 논법으로 아무것도 알 수 없습니다.
:::

:::check[(2)에서 콤팩트하다는 가정을 빼면 어떻게 되는가? $m = 0$이면 왜 뺐는가?]
$\mathbb{R}^m$의 $dx_1 \wedge \dots \wedge dx_m$은 $d(x_1\,dx_2 \wedge \dots \wedge dx_m)$이므로 거짓이 됩니다. $m = 0$이면 $-1$차 형식이 없으므로 물을 것이 없습니다.
:::
