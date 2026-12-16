---
title: 반바퀴 보조정리
title_en: The Half-Turn Lemma
aliases: [반원에 머무는 경로의 들어올림, 한 점을 피하는 사상의 들어올림, half-turn lemma, lift of a map avoiding a point of the circle]
kind: theorem
field: differential-geometry
msc: ["53A04", "57M10"]
level: undergrad
summary: "연결공간에서 원 𝕋 로 가는 연속사상이 𝕋 의 한 점 −e(t) 를 지나지 않으면, 그 들어올림의 두 값의 차는 국소 역함수 ψ_t 로 계산되고 절댓값이 1 보다 작다. 특히 값의 허수부가 늘 0 이상인 사상이 1 에서 −1 로 가면 들어올림은 정확히 1/2 만큼, 허수부가 늘 0 이하이면 −1/2 만큼 움직인다."
requires: [function, function-composition, real-number-arithmetic, order-properties-of-reals, absolute-value, interval, complex-number, complex-field, complex-exponential-function, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, unit-circle-parametrization, topological-space, subspace-topology, continuous-map, composition-of-continuous-maps, subspace-and-continuity, homeomorphism, connected-space, connected-subsets-of-reals, circle-from-interval, covering-map, exponential-covering-of-circle, path-lifting, winding-number]
proof: full
sources:
  - ref: moller-fundamental-group-covering-spaces
    loc: "2. Covering spaces, Theorem 2.5 의 증명 첫 문단, p. 6; Theorem 2.12 (Lifting Theorem) 의 (1)과 그 증명, p. 8; 3.4 Applications of π₁(S¹), Lemma 3.8 의 증명, p. 10; Theorem 3.1 의 증명, p. 8"
    checked: original
    note: "출처 Theorem 2.5 의 증명 첫 문단은 경로 u 를 들어올릴 때, 분할의 한 구간이 고르게 덮인 근방 U 로 옮겨지면 그 구간 위의 들어올림을 (p|(U × {ℓ}))⁻¹ ∘ u 로 잇는다. 고르게 덮인 열린집합 안에 머무는 사상의 들어올림이 판 위의 국소 역함수와의 합성이라는 이 논법이 (1)의 (i)이다. Theorem 2.12 의 (1)은 연결공간 B 위에서 한 점을 정한 들어올림이 많아야 하나라는 것이고, (1)의 (ii)가 쓰는 '두 들어올림은 정수 상수만큼 다르다'는 e 에 대한 같은 종류의 사실이다. 출처 3.4소절 Applications of π₁(S¹) 의 Lemma 3.8 의 증명(p.10)은 들어올림이 ω̃(s + 1/2) = ω̃(s) + q/2 (q 는 홀수)를 만족한다는 데서 들어올림의 차가 반정수인 경우를 다루지만, 경로가 원의 위쪽·아래쪽 절반에 머문다는 조건으로 차를 정하는 (2)–(4)의 꼴은 출처에서 찾지 못했다(검색어 half, upper, lower, semicircle, 1/2). 반례 '원을 한 바퀴 도는 경로'의 경로와 그 들어올림 s ↦ s 는 출처 Theorem 3.1 의 증명(p.8)의 ω₁ 과 그 들어올림 u₁(t) = t 를 이 강의의 e 로 적은 것과 같은 대상이다."
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, C Total signed curvature, Proposition 6.5 와 그 뒤 문단, p.58, plane-curves.tex:229–237"
    checked: original
    note: "출처 Proposition 6.5 는 단순 닫힌 매끄러운 평면 곡선의 전부호곡률이 ±2π 라는 것(회전 지수 정리)이고, 출처는 이것을 내접 다각형과 다각형의 내각의 합으로 증명한 뒤 '더 개념적인 증명은 하인츠 호프가 했다'며 Hopf 의 1935년 논문과 Lecture Notes in Mathematics 1000 의 p.42 를 인용한다. 출처의 증명은 이 항목을 쓰지 않는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(반바퀴의 부호, 등호 경우)"
updated: 2026-12-16
---

:::statement
원 $\mathbb{T}$, 함수 $e : \mathbb{R} \to \mathbb{T}$($e(t) = \exp(2\pi i t)$)와 그 위상은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 열린구간 $V_t$, $\mathbb{T}$의 부분집합 $U_z = \mathbb{T} - \{-z\}$, 국소 역함수 $\psi_t : U_{e(t)} \to \mathbb{R}$는 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 것이고, $e$를 통한 들어올림은 [[covering-map|피복 사상]]의 것이다. 연결공간은 [[connected-space|연결공간]]의 것이다. 복소수, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다.

다음이 성립한다. 아래에서 $Z$는 연결공간이고, $u : Z \to \mathbb{T}$는 연속이며, $\tilde u : Z \to \mathbb{R}$는 $u$의 $e$를 통한 들어올림이고, $z$, $z'$은 $Z$의 점이다.

1. (한 점을 피하는 사상) $t$가 실수이고 모든 $w \in Z$에서 $u(w) \ne -e(t)$라 하자.
   - (i) $u$의 값은 모두 $U_{e(t)}$에 들고, $w$에서의 값이 $\psi_t(u(w))$인 함수 $\psi_t \circ u : Z \to \mathbb{R}$는 $u$의 들어올림이며 그 값은 모두 $V_t$에 든다.
   - (ii) 정수 $k$가 있어 $Z$의 모든 점 $w$에서 $\tilde u(w) = \psi_t(u(w)) + k$이다. 따라서
     $$
     \begin{aligned}
     &\tilde u(z') - \tilde u(z) \\
     &\quad = \psi_t(u(z')) - \psi_t(u(z))
     \end{aligned}
     $$
     이고 $|\tilde u(z') - \tilde u(z)| < 1$이다.
   - (iii) $u(z) = u(z')$이면 $\tilde u(z) = \tilde u(z')$이다.
2. (값) $e(0) = 1$, $e(1/4) = i$, $e(1/2) = -1$, $e(3/4) = -i$, $e(1) = 1$이다. 따라서 $U_{e(1/4)} = \mathbb{T} - \{-i\}$이고 $U_{e(3/4)} = \mathbb{T} - \{i\}$이다. 또
   $$
   \begin{aligned}
   \psi_{1/4}(1) &= 0, & \psi_{1/4}(-1) &= \tfrac{1}{2}, \\
   \psi_{3/4}(-1) &= \tfrac{1}{2}, & \psi_{3/4}(1) &= 1
   \end{aligned}
   $$
   이다.
3. (허수부가 $0$ 이상인 사상) 모든 $w \in Z$에서 $0 \le \operatorname{Im} u(w)$라 하자. 그러면 $u$는 $-i$를 값으로 갖지 않고 (1)이 $t = 1/4$에서 성립한다. 특히
   - (i) $u(z) = 1$이고 $u(z') = -1$이면 $\tilde u(z') - \tilde u(z) = 1/2$이다.
   - (ii) $u(z) = -1$이고 $u(z') = 1$이면 $\tilde u(z') - \tilde u(z) = -1/2$이다.
4. (허수부가 $0$ 이하인 사상) 모든 $w \in Z$에서 $\operatorname{Im} u(w) \le 0$이라 하자. 그러면 $u$는 $i$를 값으로 갖지 않고 (1)이 $t = 3/4$에서 성립한다. 특히
   - (i) $u(z) = 1$이고 $u(z') = -1$이면 $\tilde u(z') - \tilde u(z) = -1/2$이다.
   - (ii) $u(z) = -1$이고 $u(z') = 1$이면 $\tilde u(z') - \tilde u(z) = 1/2$이다.
5. (경로) $[0, 1]$은 연결공간이다. 따라서 $c : [0, 1] \to \mathbb{T}$가 연속이고 $\tilde c$가 $c$의 $e$를 통한 들어올림이면 (1)–(4)를 $Z = [0, 1]$, $u = c$, $\tilde u = \tilde c$, $z = 0$, $z' = 1$에 쓸 수 있다. 예컨대 모든 $s \in [0, 1]$에서 $0 \le \operatorname{Im} c(s)$이고 $c(0) = 1$, $c(1) = -1$이면 $\tilde c(1) - \tilde c(0) = 1/2$이다.
:::

:::english
The circle $\mathbb{T}$, the map $e : \mathbb{R} \to \mathbb{T}$ ($e(t) = \exp(2\pi i t)$) and their topologies are those of "Gluing the Ends of a Closed Interval into a Circle". The open intervals $V_t$, the subsets $U_z = \mathbb{T} - \{-z\}$ and the local inverses $\psi_t : U_{e(t)} \to \mathbb{R}$ are those of "The Map e Is a Covering Map", and lifts through $e$ are as in "Covering Map". Connected spaces are as in "Connected Spaces". Complex numbers, $\operatorname{Im}$ and $i$ are as in "Complex Number"; the field operations of $\mathbb{C}$ and the convention of writing real numbers in complex positions are as in "The Field of Complex Numbers".

The following hold, where $Z$ is a connected space, $u : Z \to \mathbb{T}$ is continuous, $\tilde u : Z \to \mathbb{R}$ is a lift of $u$ through $e$, and $z$, $z'$ are points of $Z$.

1. (Maps avoiding a point) Let $t$ be real and suppose $u(w) \ne -e(t)$ for all $w \in Z$.
   - (i) All values of $u$ lie in $U_{e(t)}$, and the function $\psi_t \circ u : Z \to \mathbb{R}$ with value $\psi_t(u(w))$ at $w$ is a lift of $u$ whose values all lie in $V_t$.
   - (ii) There is an integer $k$ with $\tilde u(w) = \psi_t(u(w)) + k$ for all $w \in Z$. Hence $\tilde u(z') - \tilde u(z) = \psi_t(u(z')) - \psi_t(u(z))$ and $|\tilde u(z') - \tilde u(z)| < 1$.
   - (iii) If $u(z) = u(z')$ then $\tilde u(z) = \tilde u(z')$.
2. (Values) $e(0) = 1$, $e(1/4) = i$, $e(1/2) = -1$, $e(3/4) = -i$, $e(1) = 1$. Hence $U_{e(1/4)} = \mathbb{T} - \{-i\}$ and $U_{e(3/4)} = \mathbb{T} - \{i\}$. Moreover $\psi_{1/4}(1) = 0$, $\psi_{1/4}(-1) = 1/2$, $\psi_{3/4}(-1) = 1/2$ and $\psi_{3/4}(1) = 1$.
3. (Maps with non-negative imaginary part) Suppose $0 \le \operatorname{Im} u(w)$ for all $w \in Z$. Then $u$ does not take the value $-i$ and (1) holds with $t = 1/4$. In particular
   - (i) if $u(z) = 1$ and $u(z') = -1$, then $\tilde u(z') - \tilde u(z) = 1/2$;
   - (ii) if $u(z) = -1$ and $u(z') = 1$, then $\tilde u(z') - \tilde u(z) = -1/2$.
4. (Maps with non-positive imaginary part) Suppose $\operatorname{Im} u(w) \le 0$ for all $w \in Z$. Then $u$ does not take the value $i$ and (1) holds with $t = 3/4$. In particular
   - (i) if $u(z) = 1$ and $u(z') = -1$, then $\tilde u(z') - \tilde u(z) = -1/2$;
   - (ii) if $u(z) = -1$ and $u(z') = 1$, then $\tilde u(z') - \tilde u(z) = 1/2$.
5. (Paths) $[0, 1]$ is a connected space. Hence if $c : [0, 1] \to \mathbb{T}$ is continuous and $\tilde c$ is a lift of $c$ through $e$, then (1)–(4) apply with $Z = [0, 1]$, $u = c$, $\tilde u = \tilde c$, $z = 0$, $z' = 1$. For example, if $0 \le \operatorname{Im} c(s)$ for all $s \in [0, 1]$, $c(0) = 1$ and $c(1) = -1$, then $\tilde c(1) - \tilde c(0) = 1/2$.
:::

## 직관

들어올림 $\tilde u$는 $u$가 원을 따라 움직인 양을 바퀴 수로 잰다. $e$는 길이 $1$인 구간마다 원을 한 바퀴 돌므로, $\tilde u$가 $1$ 이상 움직이려면 $u$가 원의 모든 점을 한 번씩은 지나야 한다. 그러니 $u$가 원의 한 점 $-e(t)$를 한 번도 지나지 않으면 $\tilde u$는 길이 $1$인 열린구간 하나를 벗어날 수 없고, 그 구간 위에서는 $e$가 되돌릴 수 있는 사상이어서 $\tilde u$의 값이 $u$의 값만으로 정해진다((1)).

허수부가 늘 $0$ 이상인 사상은 원의 위쪽 절반에 머물고 아래 끝 $-i$를 지나지 않는다. 위쪽 절반을 따라 $1$에서 $-1$까지 가는 것은 반시계 방향으로 반 바퀴이므로 들어올림은 $1/2$만큼 늘어난다((3)). 아래쪽 절반을 따라 $1$에서 $-1$로 가면 시계 방향으로 반 바퀴, 곧 $-1/2$이다((4)). 가는 도중에 얼마나 머뭇거리거나 되돌아오든 상관없다는 것이 이 정리의 쓸모이다.

## 증명

:::idea
$u$가 $-e(t)$를 피하면 $\psi_t \circ u$가 $u$의 들어올림 하나이다. 연결공간 위의 두 들어올림은 정수 상수만큼 다르므로, $\tilde u$의 두 값의 차는 $\psi_t \circ u$의 두 값의 차와 같다. 나머지는 $\psi_t$의 값을 $\psi_t(e(s)) = s$로 계산하는 것이다.
:::

:::proof
"피복 (n)"은 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 번호이다.

**(1).** (i) $w \in Z$이면 $u(w) \in \mathbb{T}$이고 $u(w) \ne -e(t)$이므로 $u(w) \in \mathbb{T} - \{-e(t)\} = U_{e(t)}$이다. 피복 (1)의 (ii)에 의해 $\psi_t$를 공역을 $V_t$로 둔 함수는 위상동형사상 $e|_{V_t} : V_t \to U_{e(t)}$의 역함수이므로 연속이다. $u$를 $Z$에서 $U_{e(t)}$로의 함수로 본 것은 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 연속이고, $V_t$에서 $\mathbb{R}$로의 포함함수는 같은 항목의 (1)의 (i)에 의해 연속이다. [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $\psi_t \circ u : Z \to \mathbb{R}$는 연속이고 그 값은 $V_t$에 든다. 또 피복 (1)의 (ii)에 의해 모든 $w$에서 $e(\psi_t(u(w))) = u(w)$이므로 $\psi_t \circ u$는 $u$의 들어올림이다.

(ii) $Z$가 연결공간이고 $\tilde u$와 $\psi_t \circ u$가 둘 다 $u$의 들어올림이므로, 피복 (3)의 (ii)에 의해 정수 $k$가 있어 모든 $w$에서 $\tilde u(w) = \psi_t(u(w)) + k$이다. 두 점에서 빼면 $k$가 지워져 첫 등식을 얻는다. $\psi_t(u(z))$와 $\psi_t(u(z'))$는 둘 다 $V_t = (t - \tfrac{1}{2}, t + \tfrac{1}{2})$에 들므로 그 차의 절댓값은 $1$보다 작다.

(iii) $u(z) = u(z')$이면 $\psi_t(u(z)) = \psi_t(u(z'))$이므로 (ii)에 의해 $\tilde u(z) = \tilde u(z')$이다.

**(2).** $2\pi \cdot 0 = 0$, $2\pi \cdot \tfrac{1}{4} = \pi/2$, $2\pi \cdot \tfrac{1}{2} = \pi$, $2\pi \cdot \tfrac{3}{4} = 3\pi/2$, $2\pi \cdot 1 = 2\pi$이다. $\exp(0) = 1$([[complex-exponential-function|복소 지수함수]]의 (3))이고, 나머지 넷은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $i$, $-1$, $-i$, $1$이다. 따라서 $-e(1/4) = -i$, $-e(3/4) = i$이므로 $U_{e(1/4)}$와 $U_{e(3/4)}$는 위와 같다.

$V_{1/4} = (-\tfrac{1}{4}, \tfrac{3}{4})$은 $0$과 $\tfrac{1}{2}$을 품고, $V_{3/4} = (\tfrac{1}{4}, \tfrac{5}{4})$는 $\tfrac{1}{2}$과 $1$을 품는다. 피복 (1)의 (ii)의 "$s \in V_t$이면 $\psi_t(e(s)) = s$"에 의해
$$
\begin{aligned}
\psi_{1/4}(1) &= \psi_{1/4}(e(0)) = 0, \\
\psi_{1/4}(-1) &= \psi_{1/4}(e(\tfrac{1}{2})) = \tfrac{1}{2}, \\
\psi_{3/4}(-1) &= \psi_{3/4}(e(\tfrac{1}{2})) = \tfrac{1}{2}, \\
\psi_{3/4}(1) &= \psi_{3/4}(e(1)) = 1
\end{aligned}
$$
이다.

**(3).** $\operatorname{Im}(-i) = -1 < 0$이므로 허수부가 $0$ 이상인 $u(w)$는 $-i$가 아니다. (2)에 의해 $-i = -e(1/4)$이므로 (1)의 가정이 $t = 1/4$에서 성립한다. (1)의 (ii)와 (2)에 의해 (i)의 경우 차는 $\psi_{1/4}(-1) - \psi_{1/4}(1) = \tfrac{1}{2}$이고, (ii)의 경우 $\psi_{1/4}(1) - \psi_{1/4}(-1) = -\tfrac{1}{2}$이다.

**(4).** $\operatorname{Im} i = 1 > 0$이므로 $u(w)$는 $i$가 아니다. (2)에 의해 $i = -e(3/4)$이므로 (1)의 가정이 $t = 3/4$에서 성립한다. (i)의 경우 차는 $\psi_{3/4}(-1) - \psi_{3/4}(1) = \tfrac{1}{2} - 1 = -\tfrac{1}{2}$이고, (ii)의 경우 $\psi_{3/4}(1) - \psi_{3/4}(-1) = \tfrac{1}{2}$이다.

**(5).** [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (2)에 의해 구간 $[0, 1]$은 $\mathbb{R}$의 연결 부분집합, 곧 부분공간 위상으로 연결공간이다. 나머지는 (1)–(4)를 그대로 쓴 것이다.
:::

## 예시와 반례

:::example[위쪽 반원을 두 번 오가는 경로]
$\tilde c : [0, 1] \to \mathbb{R}$를 $0 \le s \le \tfrac{1}{4}$에서 $2s$, $\tfrac{1}{4} \le s \le \tfrac{1}{2}$에서 $1 - 2s$, $\tfrac{1}{2} \le s \le 1$에서 $s - \tfrac{1}{2}$로 정하자. 세 식은 이음매 $s = \tfrac{1}{4}$, $\tfrac{1}{2}$에서 값이 같으므로 $\tilde c$는 연속이고, 그 값은 모두 $[0, \tfrac{1}{2}]$에 든다. $c = e \circ \tilde c$로 두면 $c$는 연속이고 $\tilde c$는 $c$의 들어올림이다. $c$는 $1$에서 $-1$로 갔다가 $1$로 돌아온 뒤 다시 $-1$로 간다. $c$의 값의 허수부는 $\sin y$, $y = 2\pi \tilde c(s) \in [0, \pi]$이다([[cosine-and-sine|코사인과 사인]]의 정의). $y \le \pi/2$이면 [[definition-of-pi|원주율]]의 (3)의 (i)과 $\sin 0 = 0$에 의해 $0 \le \sin y$이고, $\pi/2 \le y$이면 $x = y - \pi/2 \in [0, \pi/2]$에서 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\exp(iy) = i\exp(ix)$이므로 $\sin y = \cos x \ge 0$이다(원주율의 (6)). 곧 허수부는 늘 $0$ 이상이고, $\tilde c(1) - \tilde c(0) = \tfrac{1}{2}$이다. (3)의 (i)이 말하는 대로 중간에 되돌아온 것은 끝의 차에 남지 않는다.
:::

:::counterexample[원을 한 바퀴 도는 경로]
$c = e|_{[0, 1]}$의 들어올림 $\tilde c(s) = s$는 $\tilde c(1) - \tilde c(0) = 1$이다. 이 경로는 원의 모든 점을 지나므로 어떤 $t$에서도 (1)의 가정을 만족하지 않고, 차의 절댓값이 $1$보다 작다는 (1)의 (ii)의 결론도 성립하지 않는다. 또 $c(0) = c(1) = 1$인데 차가 $0$이 아니므로 (1)의 (iii)도 가정 없이는 성립하지 않는다.
:::

:::counterexample[아래쪽 반원을 지나는 경로]
$\tilde c(s) = -s/2$($s \in [0, 1]$)로 두고 $c = e \circ \tilde c$라 하면 $c(0) = 1$, $c(1) = e(-\tfrac{1}{2}) = -1$이고, $c(s)$의 허수부는 $\sin(-\pi s) = -\sin(\pi s) \le 0$이다($\pi s \in [0, \pi]$에서 사인이 $0$ 이상이라는 것은 '위쪽 반원을 두 번 오가는 경로'에서와 같다). $\tilde c(1) - \tilde c(0) = -\tfrac{1}{2}$이고, 이것이 (4)의 (i)이다. 끝점만으로는 차가 $\tfrac{1}{2}$인지 $-\tfrac{1}{2}$인지 정해지지 않고 어느 쪽 절반을 지나는지가 필요하다.
:::

## 역사와 맥락

Petrunin 과 Zamora Barrera 의 *What is differential geometry: curves and surfaces* 는 단순 닫힌 평면 곡선의 전부호곡률이 $\pm 2\pi$라는 회전 지수 정리를 내접 다각형으로 증명하고, 더 개념적인 증명은 호프(H. Hopf, 1935)가 했다고 인용한다. 고르게 덮인 열린집합 안에 머무는 사상을 판 위의 국소 역함수로 들어올리는 것은 Møller 의 강의록이 경로를 들어올릴 때 쓰는 논법이다.

## 확인 질문

:::check[(3)에서 $u(z) = 1$, $u(z') = i$이면 차는 얼마인가?]
(2)에 의해 $i = e(\tfrac{1}{4})$이고 $\tfrac{1}{4} \in V_{1/4}$이므로 $\psi_{1/4}(i) = \tfrac{1}{4}$이다. (1)의 (ii)에 의해 차는 $\psi_{1/4}(i) - \psi_{1/4}(1) = \tfrac{1}{4}$, 곧 사분의 일 바퀴이다.
:::

:::check[(3)에서 $u(z) = u(z') = -1$이면 차는 얼마인가?]
(1)의 (iii)에 의해 $0$이다. 위쪽 절반에 머무는 사상은 같은 점으로 돌아올 때 바퀴 수가 바뀌지 않는다.
:::
