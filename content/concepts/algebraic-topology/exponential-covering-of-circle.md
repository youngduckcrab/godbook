---
title: e 는 피복 사상이다
title_en: The Map e Is a Covering Map
aliases: [실수에서 원으로 가는 피복 사상, exp(2πit) 는 피복 사상, e 를 통한 들어올림, 들어올림의 차는 정수, covering of the circle by the real line, exponential covering of the circle]
kind: theorem
field: algebraic-topology
msc: ["57M10"]
level: undergrad
summary: 실수 t 를 exp(2πit) 로 보내는 함수 e 는 실수에서 원 𝕋 로 가는 피복 사상이다. 원의 점 z 에서 그 맞은편 점 하나를 뺀 열린집합 위에서, e(s) = z 인 실수 s 를 가운데로 하는 길이 1 인 열린구간들이 판이 되고, 그 위의 역함수는 주 로그로 쓴다. e 를 통한 들어올림에 정수를 더해도 들어올림이고, 연결공간 위에서 같은 함수의 두 들어올림은 정수 하나만큼 차이 난다.
requires: [set, subset, function, function-composition, injective-surjective-bijective, image-and-preimage, adding-or-removing-an-element, family-of-sets, real-number-arithmetic, order-properties-of-reals, prime-number, absolute-value, triangle-inequality, interval, complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, addition-law-of-complex-exponential, definition-of-pi, periodicity-of-trigonometric-functions, unit-circle-parametrization, natural-logarithm, principal-logarithm, continuity-of-complex-operations, topological-space, topology-examples, subspace-topology, closed-set, continuous-map, composition-of-continuous-maps, subspace-and-continuity, homeomorphism, hausdorff-space, connected-space, locally-constant-function, connected-subsets-of-reals, open-and-closed-sets-of-reals, metric-subspace-topology, max-metric-and-product-topology, circle-from-interval, covering-map]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Covering spaces and fundamental groups of spheres 절의 Example covering-of-circle, content/homotopy.tex:330–333"
    checked: original
    note: "출처는 p(x) = (cos(2πx), sin(2πx)) 로 정한 p : ℝ → S¹ 이 피복 사상이라고 증명 없이 적는다. 출처의 S¹ 과 p 는 원 𝕋 와 e 이다(circle-from-interval 의 참고 '출처의 원과 같은 공간'). 이 항목의 (1)은 그 주장을 고르게 덮인 열린집합 U_z 와 판 V_s 를 밝혀 증명한 것이고, 국소 역함수를 주 로그로 쓴 것은 이 항목의 길이다. 출처는 정리 fundamental-group-of-spheres 의 n = 1 의 증명(homotopy.tex:373)에서 b = (1, 0) 에 대하여 p⁻¹({b}) = ℤ 라고 적는다. 예 '점 $i$ 위의 두 판'의 판의 족 {V_k : k ∈ ℤ} 가 그 섬유에 맞는다. 같은 증명(383)은 γ_n 의 들어올림에 정수 m 을 더한 m + γ̃_n 을 m 에서 시작하는 γ_n 의 들어올림이라고 적는데, 이것이 (2)의 한 경우다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Example 2.4, p. 6"
    checked: original
    note: "출처 Example 2.4 는 p_∞(s) = e^{2πs} = (cos(2πs), sin(2πs)) 로 정한 p_∞ : ℝ → S¹ 이 섬유 p_∞⁻¹(1) = ℤ 인 원의 피복 사상이라고 증명 없이 적는다. 가운데 식 e^{2πs} 에는 i 가 빠져 있고(PDF 와 LaTeX 원본 모두), 뒤의 식 (cos(2πs), sin(2πs)) 가 뜻하는 함수는 e 이다. 같은 예는 n ∈ ℤ 마다 p_n(z) = zⁿ 으로 정한 p_n : S¹ → S¹ 이 섬유 ℤ/nℤ 인 피복 사상이라고 적는데, n = 0 이면 p_0 은 값이 1 뿐인 상수함수여서 전사가 아니므로 피복 사상이 아니다. 이 항목은 p_n 을 다루지 않는다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Definition 2.2 와 Example 2.3, p. 5"
    checked: original
    note: "출처 Definition 2.2 는 군 G 의 작용으로서 모든 점에 근방 U 가 있어 옮긴 근방 gU (g ∈ G) 가 서로소인 것을 covering space action 이라 하고, Example 2.3 은 ℤ 가 ℝ 에 (n, t) 를 n + t 로 보내 작용하는 것이 그런 작용이며 궤도 공간 ℤ\\ℝ 가 원이라고 적는다. (1)의 (iii)의 판 V_s 들이 서로 정수만큼 옮긴 것이고 서로소라는 것이 이 작용의 조건과 같은 내용이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자 확인(독립 검토 없음). 경계 경우에서 거짓인 설명 문장, 틀린 출처 부정 주장, 줄 번호를 고침"
added: 2026-12-08
---

:::statement
함수 $e : \mathbb{R} \to \mathbb{T}$, 곧 실수 $t$에서의 값이 $e(t) = \exp(2\pi i t)$인 함수와 원 $\mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이고, $\mathbb{T}$의 군 구조는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이다. $0$과 음의 실수를 뺀 평면 $\Omega$와 주 로그 $\operatorname{Log}$는 [[principal-logarithm|주 로그]]의 것이고, 체 $\mathbb{C}$의 연산과 $\operatorname{Im}$은 [[complex-field]], [[complex-number]]의 것이다. 피복 사상, 고르게 덮인 열린집합, 판의 족, 들어올림은 [[covering-map|피복 사상]]의 것이고, 연결공간은 [[connected-space|연결공간]]의 것이다. $\mathbb{C}$, $\mathbb{R}$, 그 부분집합의 위상은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]에서와 같고, 열린구간의 기호는 [[interval]]의 것이다. $\mathbb{Z}$는 $\mathbb{R}$의 부분집합으로 본다.

**판과 국소 역함수.** 실수 $t$마다 열린구간 $V_t = (t - \tfrac{1}{2}, t + \tfrac{1}{2})$로 두고, $\mathbb{T}$의 원소 $z$마다 $U_z = \mathbb{T} - \{-z\}$로 둔다. 실수 $t$마다, $w \in U_{e(t)}$에서의 값이
$$
\psi_t(w) = t + \frac{\operatorname{Im} \operatorname{Log}\bigl(w / e(t)\bigr)}{2\pi}
$$
인 함수 $\psi_t : U_{e(t)} \to \mathbb{R}$를 둔다. 아래 (1)의 (i)에 의해 $w \in U_{e(t)}$이면 $w / e(t) \in \Omega$이므로 이 값이 정해진다. 기호 $V_t$, $U_z$, $\psi_t$는 이 항목과 이것을 인용하는 곳에서 이 뜻으로 쓴다.

다음이 성립한다. 아래에서 $Z$는 위상공간이고, $e$를 통한 들어올림은 [[covering-map|피복 사상]]의 뜻이며 (1)의 (iii)에 의해 뜻이 있다.

1. ($e$는 피복 사상이다)
   - (i) $z \in \mathbb{T}$이면 $-z \in \mathbb{T}$이고, $U_z$는 $\mathbb{T}$의 열린집합이며 $z \in U_z$이다. 또 $w \in U_z$이면 $w / z \in \Omega$이다.
   - (ii) 실수 $t$에 대하여 $e(V_t) \subseteq U_{e(t)}$이고, $e$를 $V_t$로 제한하고 공역을 $U_{e(t)}$로 둔 함수는 위상동형사상이다. 그 역함수는 공역을 $V_t$로 둔 $\psi_t$이다. 곧 $\psi_t$의 값은 모두 $V_t$에 들고, $s \in V_t$이면 $\psi_t(e(s)) = s$이며, $w \in U_{e(t)}$이면 $e(\psi_t(w)) = w$이다.
   - (iii) $z \in \mathbb{T}$이면 $\{V_s : s \in \mathbb{R},\ e(s) = z\}$는 $U_z$ 위의 판의 족이다. 따라서 $e : \mathbb{R} \to \mathbb{T}$는 피복 사상이다.
2. (정수를 더한 들어올림) $u : Z \to \mathbb{T}$가 연속이고 $\tilde u$가 $u$의 $e$를 통한 들어올림이며 $k$가 정수이면, $z \in Z$에서의 값이 $\tilde u(z) + k$인 함수 $\tilde u + k$도 $u$의 들어올림이다.
3. (들어올림의 차)
   - (i) $Z$가 연결공간이고 $h : Z \to \mathbb{R}$가 연속이며 $h$의 값이 모두 정수이면 $h$는 상수이다. 곧 $Z$의 모든 점 $z$, $z'$에서 $h(z) = h(z')$이다.
   - (ii) $Z$가 연결공간이고 $\tilde u_1$, $\tilde u_2$가 같은 연속함수 $u : Z \to \mathbb{T}$의 $e$를 통한 들어올림이면, 정수 $k$가 있어 $Z$의 모든 점 $z$에서 $\tilde u_2(z) = \tilde u_1(z) + k$이다. $Z \ne \emptyset$이면 이 $k$는 하나뿐이다.
   - (iii) (ii)의 가정 아래에서 $Z$의 한 점 $z_0$에서 $\tilde u_1(z_0) = \tilde u_2(z_0)$이면 $\tilde u_1 = \tilde u_2$이다.
:::

:::english
The function $e : \mathbb{R} \to \mathbb{T}$ with $e(t) = \exp(2\pi i t)$ and the circle $\mathbb{T}$ are as in the entry on gluing the ends of a closed interval into a circle, and the group structure of $\mathbb{T}$ is as in the entry on the parametrization of the circle $\mathbb{T}$. The plane $\Omega$ with $0$ and the negative reals removed and the principal logarithm $\operatorname{Log}$ are as in the entry on the principal logarithm; the field operations of $\mathbb{C}$ and $\operatorname{Im}$ are as in the entries on the complex field and complex numbers. Covering maps, evenly covered open sets, families of sheets and lifts are as in the entry on covering maps, and connected spaces as in the entry on connected spaces. The topologies of $\mathbb{C}$, $\mathbb{R}$ and their subsets are as in the entry on the circle, and the notation for open intervals is as in the entry on intervals. $\mathbb{Z}$ is regarded as a subset of $\mathbb{R}$.

**Sheets and local inverses.** For each real number $t$ let $V_t = (t - \tfrac{1}{2}, t + \tfrac{1}{2})$, and for each element $z$ of $\mathbb{T}$ let $U_z = \mathbb{T} - \{-z\}$. For each real number $t$, let $\psi_t : U_{e(t)} \to \mathbb{R}$ be the function whose value at $w \in U_{e(t)}$ is
$$
\psi_t(w) = t + \frac{\operatorname{Im} \operatorname{Log}\bigl(w / e(t)\bigr)}{2\pi}.
$$
By (1)(i) below, $w / e(t) \in \Omega$ for $w \in U_{e(t)}$, so this value is defined. The symbols $V_t$, $U_z$, $\psi_t$ have this meaning in this entry and wherever it is cited.

The following hold. Below, $Z$ is a topological space, and lifts through $e$ are in the sense of the entry on covering maps, which makes sense by (1)(iii).

1. ($e$ is a covering map)
   - (i) If $z \in \mathbb{T}$, then $-z \in \mathbb{T}$, $U_z$ is an open set of $\mathbb{T}$, and $z \in U_z$. Moreover, if $w \in U_z$ then $w / z \in \Omega$.
   - (ii) For a real number $t$, $e(V_t) \subseteq U_{e(t)}$, and the function obtained by restricting $e$ to $V_t$ and taking $U_{e(t)}$ as codomain is a homeomorphism. Its inverse is $\psi_t$ with codomain $V_t$. That is, all values of $\psi_t$ lie in $V_t$; if $s \in V_t$ then $\psi_t(e(s)) = s$; and if $w \in U_{e(t)}$ then $e(\psi_t(w)) = w$.
   - (iii) If $z \in \mathbb{T}$, then $\{V_s : s \in \mathbb{R},\ e(s) = z\}$ is a family of sheets over $U_z$. Hence $e : \mathbb{R} \to \mathbb{T}$ is a covering map.
2. (Adding an integer to a lift) If $u : Z \to \mathbb{T}$ is continuous, $\tilde u$ is a lift of $u$ through $e$ and $k$ is an integer, then the function $\tilde u + k$ whose value at $z \in Z$ is $\tilde u(z) + k$ is also a lift of $u$.
3. (Difference of lifts)
   - (i) If $Z$ is connected and $h : Z \to \mathbb{R}$ is continuous with all values integers, then $h$ is constant; that is, $h(z) = h(z')$ for all points $z$, $z'$ of $Z$.
   - (ii) If $Z$ is connected and $\tilde u_1$, $\tilde u_2$ are lifts through $e$ of the same continuous function $u : Z \to \mathbb{T}$, then there is an integer $k$ with $\tilde u_2(z) = \tilde u_1(z) + k$ for every point $z$ of $Z$. If $Z \ne \emptyset$, this $k$ is unique.
   - (iii) Under the assumptions of (ii), if $\tilde u_1(z_0) = \tilde u_2(z_0)$ at one point $z_0$ of $Z$, then $\tilde u_1 = \tilde u_2$.
:::

## 직관

$e$는 실직선을 원 $\mathbb{T}$에 감는 용수철입니다. 길이 $1$만큼 갈 때마다 한 바퀴를 돌므로, 원의 한 점 $z$ 위에는 정수 간격으로 늘어선 실수들이 놓여 있습니다. 원에서 $z$의 맞은편 점 $-z$ 하나를 빼면 열린 호 $U_z$가 남고, 직선 위에서는 $z$ 위의 점 $s$마다 그 점을 가운데로 하는 길이 $1$의 열린구간 $V_s$가 그 호를 정확히 한 번 덮습니다. 이 구간들이 판이고, 서로 이웃한 두 판은 맞은편 점 위의 실수에서 끊겨 겹치지 않습니다.

판 $V_t$ 위의 역함수 $\psi_t$는 "가운데 $t$에서 얼마나 돌았는가"를 잽니다. $w$가 $e(t)$에서 각 $\varphi$만큼 돌아간 점이면 $w / e(t) = \exp(i\varphi)$이고, $-\pi < \varphi < \pi$인 그 각을 주 로그가 돌려줍니다. 맞은편 점에서는 각이 $\pi$인지 $-\pi$인지 정할 수 없으므로 그 점을 뺐습니다.

(3)은 들어올림이 얼마나 자유로운지를 말합니다. 같은 $u$의 두 들어올림은 점마다 정수만큼 차이 나는데, 정의역이 끊기지 않은 덩어리이면 그 정수가 점마다 뛸 수 없으므로 하나로 고정됩니다. 그래서 한 점의 값이 들어올림 전체를 정합니다.

## 증명

:::idea
$e(s) / e(t) = \exp(2\pi i (s - t))$이므로 $|s - t| < \tfrac{1}{2}$이면 그 각 $2\pi(s - t)$가 $-\pi$와 $\pi$ 사이에 있고, 주 로그가 그 각을 되돌려 준다. 판들이 서로소라는 것과 덮는다는 것은 $e$의 값이 같은 두 실수의 차가 정수라는 것에서 나온다.
:::

:::hint
(1)의 (ii): $s \in V_t$이면 $w = 2\pi i (s - t)$가 [[principal-logarithm|주 로그]]의 (5)의 띠 $S$에 드는 것을 보이십시오.
:::

:::hint
(1)의 (iii)의 덮기: $e(r) \in U_z$이고 $e(t) = z$이면 $r' = \psi_t(e(r))$은 $V_t$에 들고 $e(r') = e(r)$입니다. $r - r'$은 정수입니다.
:::

:::proof
아래에서 "원 (1)의 (ii)"는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 번호, "매개화 (1)"은 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 번호, "로그 (3)"은 [[principal-logarithm|주 로그]]의 번호, "덧셈 법칙 (1)"은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 번호, "연산의 연속 (2)"는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 번호, "부분공간 연속 (3)의 (i)"은 [[subspace-and-continuity|부분공간 위상과 연속]]의 번호이다. 실수의 계산과 부등식은 [[real-number-arithmetic]]의 (K) 법칙과 [[order-properties-of-reals]]로 한다.

**준비.** [[definition-of-pi|원주율]]에 의해 $0 < \pi$이므로 $0 < 2\pi$이다. 실수 $a$, $b$에 대하여 $2\pi i (a + b) = 2\pi i a + 2\pi i b$, $2\pi i (a - b) = 2\pi i a - 2\pi i b$이므로 덧셈 법칙 (1)과 (2)에 의해
$$
\begin{gathered}
e(a + b) = e(a)\,e(b), \\
e(a - b) = \frac{e(a)}{e(b)}
\end{gathered}
$$
이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(i\pi) = -1$이다. 로그 (1)의 (i)에 의해 $\operatorname{Re}(-1) = -1 \le 0$이고 $\operatorname{Im}(-1) = 0$이므로 $-1 \notin \Omega$이다.

**(1)의 (i).** 매개화 (1)에 의해 $\mathbb{T}$는 곱셈군의 부분군이고 $-1 \in \mathbb{T}$이므로 $-z = (-1)z \in \mathbb{T}$이다. 원 (4)에 의해 $\mathbb{T}$는 하우스도르프 공간이므로 [[hausdorff-space]]의 (1)과 (2)에 의해 $\{-z\}$는 $\mathbb{T}$의 닫힌집합이고, [[closed-set]]의 (5)에 의해 $U_z = \mathbb{T} - \{-z\}$는 $\mathbb{T}$의 열린집합이다. $z = -z$이면 $2z = 0$이어서 $z = 0$인데, $|z| = 1$이므로 [[modulus-of-complex-number]]의 (1)에 의해 $z \ne 0$이다. 따라서 $z \ne -z$이고 $z \in U_z$이다.

$w \in U_z$라 하고 $u = w / z$로 두자. 부분군이므로 $u \in \mathbb{T}$, 곧 $|u| = 1$이다. $u \notin \Omega$라 해 보자. 로그 (1)의 (i)에 의해 $\operatorname{Re} u \le 0$이고 $\operatorname{Im} u = 0$이다. [[modulus-of-complex-number]]의 (1)에 의해 $(\operatorname{Re} u)^2 = |u|^2 = 1$이므로 $(\operatorname{Re} u - 1)(\operatorname{Re} u + 1) = 0$이고, $\operatorname{Re} u \le 0 < 1$이므로 $\operatorname{Re} u = -1$이다. 그러면 [[complex-field]]의 $a + bi$ 꼴로 $u = -1$이고 $w = uz = -z$인데, 이것은 $w \in U_z$와 어긋난다. 따라서 $w / z \in \Omega$이다.

**(1)의 (ii).** $t$를 실수라 하고 $z = e(t)$로 두자.

*$\psi_t$의 값.* $w \in U_z$이면 $u = w / z \in \Omega$이고, $\varphi = \operatorname{Im} \operatorname{Log} u$로 두면 로그 (3)에 의해 $-\pi < \varphi < \pi$이다. $2\pi$로 나누면 $-\tfrac{1}{2} < \varphi / (2\pi) < \tfrac{1}{2}$이므로 $\psi_t(w) = t + \varphi / (2\pi) \in V_t$이다.

*$e \circ \psi_t$.* 위와 같이 $w$, $u$, $\varphi$를 두자. $|u| = 1$이므로 로그 (4)와 [[natural-logarithm]]의 (1)에 의해 $\operatorname{Log} u = \ln 1 + i\varphi = i\varphi$이고, 로그 (3)에 의해 $\exp(i\varphi) = \exp(\operatorname{Log} u) = u$이다. 준비의 식으로
$$
\begin{aligned}
e(\psi_t(w)) &= e(t)\,e\Bigl(\frac{\varphi}{2\pi}\Bigr) \\
&= z \exp(i\varphi) = z u = w
\end{aligned}
$$
이다.

*$\psi_t \circ e$와 $e(V_t) \subseteq U_z$.* $s \in V_t$라 하고 $\theta = 2\pi(s - t)$로 두자. $-\tfrac{1}{2} < s - t < \tfrac{1}{2}$에 $2\pi > 0$을 곱하면 $-\pi < \theta < \pi$이다. $\operatorname{Im}(i\theta) = \theta$이므로 $i\theta$는 로그 (5)의 띠 $S$에 들고, 로그 (5)에 의해 $\exp(i\theta) \in \Omega$이며 $\operatorname{Log}(\exp(i\theta)) = i\theta$이다. 준비의 식으로 $e(s) / z = e(s - t) = \exp(i\theta)$이다. 따라서 $e(s)/z \in \Omega$이고, $-1 \notin \Omega$이므로 $e(s)/z \ne -1$, 곧 $e(s) \ne -z$이다. 원 (1)의 (i)에 의해 $e(s) \in \mathbb{T}$이므로 $e(s) \in U_z$이다. 또
$$
\begin{aligned}
\psi_t(e(s)) &= t + \frac{\operatorname{Im}(i\theta)}{2\pi} \\
&= t + \frac{2\pi(s - t)}{2\pi} = s
\end{aligned}
$$
이다.

*연속.* $e$를 $V_t$로 제한하고 공역을 $U_z$로 둔 함수를 $\varepsilon_t$라 하자. 원 (1)의 (i)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 연속이므로 부분공간 연속 (2)에 의해 그 제한이 연속이고, 앞 문단에 의해 값이 $U_z$에 들므로 부분공간 연속 (3)의 (i)에 의해 $\varepsilon_t$는 연속이다($U_z \subseteq \mathbb{T}$의 위상은 [[subspace-topology]]의 (4)에 의해 어느 쪽에서 보아도 같다). $\psi_t$를 보자. 연산의 연속 (2)와 부분공간 연속 (2)에 의해 $w \in U_z$를 $w$로 보내는 함수 $U_z \to \mathbb{C}$는 연속이고, 연산의 연속 (3)에 의해 그것의 $z^{-1}$배, 곧 $w$를 $w / z$로 보내는 함수는 연속이다. 그 값은 (i)에 의해 $\Omega$에 들므로 부분공간 연속 (3)의 (i)에 의해 공역을 $\Omega$로 둔 것도 연속이다. 로그 (2)에 의해 $\operatorname{Log}$는 연속이고, 연산의 연속 (2)에 의해 $\operatorname{Im}$은 연속이므로, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $w$를 $\operatorname{Im} \operatorname{Log}(w / z)$로 보내는 함수 $U_z \to \mathbb{R}$는 연속이다. [[continuous-map]]의 (2)와 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 그것을 $(2\pi)^{-1}$배 하고 상수 $t$를 더한 $\psi_t$도 연속이다. 값이 $V_t$에 들므로 공역을 $V_t$로 둔 $\psi_t$도 연속이다.

앞의 두 단락에 의해 $\psi_t \circ \varepsilon_t$는 $V_t$의 항등함수, $\varepsilon_t \circ \psi_t$는 $U_z$의 항등함수이므로, [[homeomorphism|위상동형사상]]의 (5)에 의해 $\varepsilon_t$는 위상동형사상이고 그 역함수는 $\psi_t$이다.

**(1)의 (iii).** $z \in \mathbb{T}$라 하고 $\mathcal{V} = \{V_s : s \in \mathbb{R},\ e(s) = z\}$로 두자. [[covering-map|피복 사상]]의 판의 족의 조건 (a)–(d)를 본다.

(a) $s - \tfrac{1}{2} < s + \tfrac{1}{2}$이므로 [[open-and-closed-sets-of-reals]]의 (1)에 의해 $V_s$는 $\mathbb{R}$의 열린집합이다.

(b) $V_s \ne V_{s'}$이고 $e(s) = e(s') = z$라 하자. 그러면 $s \ne s'$이고, 원 (1)의 (ii)에 의해 $k = s - s'$은 $0$이 아닌 정수이다. $0 < k$이면 [[prime-number]]의 (Z1)에 의해 $1 \le k$이고, $k < 0$이면 같은 이유로 $1 \le -k$이므로, [[absolute-value]]의 (1)에 의해 $1 \le |s - s'|$이다. $r \in V_s \cap V_{s'}$이 있다면 [[absolute-value]]의 (8)에 의해 $|r - s| < \tfrac{1}{2}$, $|r - s'| < \tfrac{1}{2}$이고, [[triangle-inequality|삼각부등식]]의 (4)와 [[absolute-value]]의 (3)에 의해 $|s - s'| \le |s - r| + |r - s'| < 1$이 되어 어긋난다. 따라서 $V_s \cap V_{s'} = \emptyset$이다.

(c) $r \in V_s$이고 $e(s) = z$이면 (ii)를 $s$에 써서 $e(r) \in U_{e(s)} = U_z$이다. 따라서 $\bigcup \mathcal{V} \subseteq e^{-1}(U_z)$이다. 거꾸로 $e(r) \in U_z$라 하자. 원 (1)의 (iv)에 의해 $e(t) = z$인 실수 $t$가 있다. $r' = \psi_t(e(r))$로 두면 (ii)에 의해 $r' \in V_t$이고 $e(r') = e(r)$이므로, 원 (1)의 (ii)에 의해 $k = r - r'$은 정수이다. $s = t + k$로 두면 원 (1)의 (ii)에 의해 $e(s) = e(t) = z$이고, $r - s = r' - t$이므로 $|r - s| < \tfrac{1}{2}$, 곧 $r \in V_s$이다. 따라서 $r \in \bigcup \mathcal{V}$이다.

(d) $V_s \in \mathcal{V}$이면 $e(s) = z$이므로 (ii)를 $s$에 쓰면 $e$를 $V_s$로 제한하고 공역을 $U_z$로 둔 함수는 위상동형사상이다.

따라서 $\mathcal{V}$는 $U_z$ 위의 판의 족이고 $U_z$는 고르게 덮여 있다. 원 (1)의 (i)과 (iv)에 의해 $e : \mathbb{R} \to \mathbb{T}$는 연속인 전사이고, $\mathbb{T}$의 모든 점 $z$는 (i)에 의해 고르게 덮인 열린집합 $U_z$에 든다. 따라서 $e$는 피복 사상이다.

**(2).** [[continuous-map]]의 (2)에 의해 상수 $k$는 연속이고, [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 $\tilde u + k$는 연속이다. $z \in Z$에서 원 (1)의 (ii)에 의해 $e(\tilde u(z) + k) = e(\tilde u(z)) = u(z)$이다.

**(3)의 (i).** $h$의 값은 모두 $\mathbb{Z}$에 들므로 부분공간 연속 (3)의 (i)에 의해 공역을 $\mathbb{Z}$로 둔 $h_{\mathbb{Z}} : Z \to \mathbb{Z}$는 연속이다. [[metric-subspace-topology]]의 (4)의 (i)에 의해 $\mathbb{Z}$의 위상은 이산위상이므로, [[locally-constant-function|국소 상수 함수]]의 (1)에 의해 $h_{\mathbb{Z}}$는 국소 상수이고, 같은 항목의 (3)에 의해 $Z$가 연결공간이므로 상수이다.

**(3)의 (ii).** $h = \tilde u_2 - \tilde u_1$, 곧 $z$에서의 값이 $\tilde u_2(z) - \tilde u_1(z)$인 함수 $Z \to \mathbb{R}$는 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 연속이다. $z \in Z$에서 $e(\tilde u_2(z)) = u(z) = e(\tilde u_1(z))$이므로 원 (1)의 (ii)에 의해 $h(z)$는 정수이다. (i)에 의해 $h$는 상수이다. $Z = \emptyset$이면 $k = 0$으로 두면 조건은 따질 점이 없어 성립한다. $Z \ne \emptyset$이면 $z_0 \in Z$가 있고, $k = h(z_0)$으로 두면 $h$가 상수이므로 모든 $z$에서 $\tilde u_2(z) - \tilde u_1(z) = k$이다. 다른 정수 $k'$도 조건을 만족하면 $k' = \tilde u_2(z_0) - \tilde u_1(z_0) = k$이다.

**(3)의 (iii).** $Z \ne \emptyset$이므로 (ii)의 $k$는 하나뿐이고 $k = \tilde u_2(z_0) - \tilde u_1(z_0) = 0$이다. 따라서 모든 $z$에서 $\tilde u_2(z) = \tilde u_1(z)$이다.
:::

## 예시와 반례

:::example[점 $i$ 위의 두 판]
$t = 0$이면 $e(0) = 1$이고, $U_1 = \mathbb{T} - \{-1\}$, $V_0 = (-\tfrac{1}{2}, \tfrac{1}{2})$입니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(i\pi/2) = i$이고 $-\pi < \tfrac{\pi}{2} < \pi$이므로, [[principal-logarithm|주 로그]]의 (4)에 의해 $\operatorname{Log} i = i\pi/2$입니다. 그래서
$$
\psi_0(i) = 0 + \frac{\pi/2}{2\pi} = \frac{1}{4}
$$
이고, 실제로 $e(\tfrac{1}{4}) = \exp(i\pi/2) = i$입니다.

$t = 1$이면 $e(1) = 1$이므로 같은 열린집합 $U_1$ 위의 다른 판 $V_1 = (\tfrac{1}{2}, \tfrac{3}{2})$을 얻고, $\psi_1(i) = 1 + \tfrac{1}{4} = \tfrac{5}{4}$입니다. $e(s) = 1$인 것은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 정확히 $s$가 정수일 때이므로, $U_1$ 위의 판의 족 (1)의 (iii)은 $\{V_k : k \in \mathbb{Z}\}$입니다. 판 $V_k$ 위에서 $i$ 위의 점은 $k + \tfrac{1}{4}$입니다.
:::

:::example[$e(s^2)$의 들어올림]
$u(s) = e(s^2)$로 정한 $u : \mathbb{R} \to \mathbb{T}$를 봅니다. $s$를 $s^2$으로 보내는 함수 $\tilde u : \mathbb{R} \to \mathbb{R}$는 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (3)에 의해 연속이고 $e \circ \tilde u = u$이므로 $u$의 들어올림입니다. (2)에 의해 정수 $k$마다 $s$에서의 값이 $s^2 + k$인 함수도 들어올림입니다. $\mathbb{R}$은 연결공간이므로([[connected-subsets-of-reals]]의 (3)) (3)의 (ii)에 의해 $u$의 들어올림은 이것들뿐이고, (3)의 (iii)에 의해 $0$에서의 값이 $0$인 들어올림은 $\tilde u$ 하나입니다.
:::

:::counterexample[길이 $\tfrac{3}{2}$인 열린구간 $(-\tfrac{1}{2}, 1)$]
판 $V_t$의 길이는 $1$입니다. 더 긴 열린구간에서는 $e$가 단사가 아닐 수 있습니다. $-\tfrac{1}{4}$과 $\tfrac{3}{4}$은 둘 다 $(-\tfrac{1}{2}, 1)$에 들고 차가 $1$이므로 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (1)의 (ii)에 의해 $e(-\tfrac{1}{4}) = e(\tfrac{3}{4}) = -i$입니다. 그래서 $(-\tfrac{1}{2}, 1)$로 제한한 $e$는 단사가 아니고, 어떤 열린집합 위의 판도 될 수 없습니다(판 위에서 $e$는 위상동형사상이어야 합니다).
:::

## 확인 질문

:::check[$\psi_{1/2}(-i)$는 무엇인가?]
$e(\tfrac{1}{2}) = \exp(i\pi) = -1$이므로 $\psi_{1/2}$는 $U_{-1} = \mathbb{T} - \{1\}$ 위의 함수이고 값은 $V_{1/2} = (0, 1)$에 듭니다. $-i \ne 1$이므로 $-i \in U_{-1}$이고, $(-i)/(-1) = i$이며 예시 '점 $i$ 위의 두 판'에서 $\operatorname{Im} \operatorname{Log} i = \tfrac{\pi}{2}$이므로
$$
\psi_{1/2}(-i) = \frac{1}{2} + \frac{1}{4} = \frac{3}{4}
$$
입니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $e(\tfrac{3}{4}) = \exp(3\pi i/2) = -i$이므로 (1)의 (ii)와 맞습니다.
:::

:::check[(3)의 (ii)에서 $Z$가 연결공간이라는 가정을 빼면 무엇이 잘못되는가?]
차가 한 정수로 고정되지 않을 수 있습니다. $Z = \{0, 1\}$에 이산위상을 주고 $u$를 값이 모두 $1$인 함수라 합시다. 모든 값이 $0$인 $\tilde u_1$과, $\tilde u_2(0) = 0$, $\tilde u_2(1) = 1$인 $\tilde u_2$는 [[continuous-map]]의 (3)에 의해 연속이고, $e(0) = e(1) = 1$이므로 둘 다 $u$의 들어올림입니다. 차 $\tilde u_2 - \tilde u_1$은 $0$에서 $0$, $1$에서 $1$이어서 상수가 아닙니다. 이 $Z$는 서로 다른 두 점이 있는 이산공간이므로 [[connected-space|연결공간]]의 (5)의 (iii)에 의해 연결공간이 아닙니다.
:::
