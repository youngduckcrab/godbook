---
title: 스트랭 분할
title_en: Strang Splitting for Reaction-Diffusion Equations
aliases: [대칭 분할, 반응확산 방정식의 스트랭 분할, 이차 정확도의 분할, 앨런–칸 방정식의 스트랭 분할, Strang splitting, symmetric splitting, second-order operator splitting]
kind: theorem
field: numerical-analysis
msc: ["65M12", "65M15", "35K57"]
level: grad
summary: "확산을 반걸음, 반응을 한 걸음, 다시 확산을 반걸음 푸는 분할의 오차가 걸음의 제곱에 비례한다는 것을 증명한다. 처음 값의 도함수가 셋째까지만 유계이면 된다. 값의 범위는 걸음의 크기와 상관없이 지켜진다. 리 분할과의 관계를 정확한 식으로 적고, 벽에서 반응항이 0 이 아니면 정확도가 떨어지는 것을 계산으로 본다."
requires: [k-times-continuously-differentiable, reaction-diffusion-equation, mild-solutions-of-reaction-diffusion-equations, lie-splitting-for-reaction-diffusion, reflection-method-for-reaction-diffusion, symmetry-of-mixed-partial-derivatives, heat-kernel-on-rn, parameter-integrals-over-open-sets, initial-value-problem-on-rn, fundamental-theorem-of-calculus-first-form, chain-rule-for-total-derivative, mean-value-theorem, smooth-bump-functions]
proof: full
sources:
  - ref: li-quan-xu-strang-splitting-allen-cahn
    loc: "1절 식 (1.7)–(1.10), p.2; Theorem 1.1, pp.2–3; 2.1절 pp.6–7, 2.2절 식 (2.5), p.7"
    checked: original
    note: "앨런–칸 방정식을 주기가 있는 상자에서 다룬다. 반응의 부호는 이 항목과 반대로 적는다(f = u³ − u). Theorem 1.1 의 (1)이 최댓값의 원리, (2)가 모양을 바꾼 에너지의 감소, (5)가 충분히 매끄러운 처음 값에서 𝐋² 노름의 이차 오차이다. 출처는 (5)의 처음 값의 보기로 H⁴⁰ 을 든다. 이 항목의 (2)는 2.1절의 논증과 같은 꼴이다. 식 (2.5)는 스트랭 분할의 값을 반걸음 옮겨 리 분할의 꼴로 적은 것이며 (3)과 같은 발상이다. 가장 큰 값으로 잰 (1)과 (3)의 진술과 증명은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "5.6.2절 pp.463–464; 5.6.3절 pp.464–467; 5.6.5절 p.471, pp.474–476"
    checked: original
    note: "5.6.2절은 한쪽을 반걸음, 다른 쪽을 한 걸음, 다시 처음 쪽을 반걸음 푸는 분할을 적고 오차가 시각의 간격의 제곱에 비례한다고 적는다. 증명은 없다. p.476 은 반응이 선형이고 끝값이 0 인 문제에서 각 부분을 이차의 방법으로 풀 때 잰 차수가 2 라고 적는다. 그 계산은 반응을 반걸음, 확산을 한 걸음, 다시 반응을 반걸음 풀어 이 항목과 순서가 반대이다. 5.6.3절은 로지스틱 상미분방정식을 두 분할로 풀어 견주며, 예시 '로지스틱 방정식에서 두 분할 견주기'와 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $f : \mathbb{R} \to \mathbb{R}$는 [[k-times-continuously-differentiable|네 번 연속미분가능]]하다. $\mathbb{R}^n$에서 [[reaction-diffusion-equation|반응확산 방정식]]
$$
\partial_tu = \operatorname{lap} u + f(u)
$$
를 생각한다. 열흐름 $\mathsf{H}_t$는 [[mild-solutions-of-reaction-diffusion-equations|적분방정식의 해]]의 것이고, 반응만 푸는 흐름 $\mathsf{N}_t$는 [[lie-splitting-for-reaction-diffusion|리 분할]]의 것이다. $k > 0$일 때
$$
\mathsf{S}_k\varphi = \mathsf{H}_{k/2}\,\mathsf{N}_k\,\mathsf{H}_{k/2}\,\varphi
$$
로 두고, $\mathsf{S}_k^ju_0$을 시각 $t_j = jk$에서의 근삿값으로 삼는 방법을 **스트랭 분할**(Strang splitting)이라 한다. 확산을 반걸음, 반응을 한 걸음, 확산을 다시 반걸음 푼다. 이 항목의 $\mathsf{S}_k$는 이것이고, 리 분할의 한 걸음은 $\mathsf{N}_k\mathsf{H}_k$로 쓴다.

$\alpha \le \beta$이고 $f(\alpha) \ge 0 \ge f(\beta)$라 하자. $u_0 : \mathbb{R}^n \to \mathbb{R}$는 값이 $[\alpha, \beta]$에 드는 연속함수이고 $u$는 처음 값이 $u_0$인 해이다. $u$는 모든 시각에서 있다. 다음이 성립한다.

1. (**오차는 걸음의 제곱에 비례한다**) $u_0$이 세 번 연속미분가능하고, 첫째부터 셋째까지의 모든 편도함수의 절댓값이 $D$ 이하라 하자. $T > 0$이면 $n$, $f$, $\alpha$, $\beta$, $T$, $D$만으로 정해지는 실수 $C$가 있어, $k > 0$이고 $t_j \le T$일 때
   $$
   \begin{aligned}
   &\sup_{x \in \mathbb{R}^n} |(\mathsf{S}_k^ju_0)(x) - u(x, t_j)| \\
   &\quad \le Ck^2
   \end{aligned}
   $$
   이다. $\alpha$, $\beta$에 대한 가정이 없어도, $u_0$이 유계이고 위의 조건을 만족하며 해가 $[0, T]$에서 있으면 실수 $C$와 $k_0 > 0$이 있어 $0 < k \le k_0$일 때 $\mathsf{S}_k^ju_0$이 정해지고 같은 부등식이 성립한다.
2. (**모든 걸음에서 지켜지는 것**) $k > 0$이 무엇이든 $\mathsf{S}_k$는 값이 $[\alpha, \beta]$에 드는 유계인 연속함수를 그런 함수로 옮기고 순서를 지킨다. 특히 $f(s) = s - s^3$이고 $|u_0| \le 1$이면 모든 $k$와 $j$에서 $|\mathsf{S}_k^ju_0| \le 1$이다.
3. (**리 분할과의 관계**) 값이 $[\alpha, \beta]$에 드는 연속함수 $\varphi$와 $j \ge 1$에 대하여
   $$
   \begin{aligned}
   &\mathsf{S}_k^j\varphi \\
   &\ = \mathsf{H}_{k/2}(\mathsf{N}_k\mathsf{H}_k)^{j-1}\mathsf{N}_k\mathsf{H}_{k/2}\varphi, \\
   &\mathsf{S}_k^j\mathsf{H}_{k/2}\varphi = \mathsf{H}_{k/2}(\mathsf{N}_k\mathsf{H}_k)^j\varphi
   \end{aligned}
   $$
   이다. 따라서 $V = \mathsf{N}_k\mathsf{H}_kV$이면 $W = \mathsf{H}_{k/2}V$는 $\mathsf{S}_kW = W$이고, $\mathsf{S}_kW = W$이면 $V = \mathsf{N}_k\mathsf{H}_{k/2}W$는 $V = \mathsf{N}_k\mathsf{H}_kV$이며 $W = \mathsf{H}_{k/2}V$이다.
4. (**상자**) $\mathsf{B}$가 열린 상자이고, 모든 면이 노이만 면이거나, 모든 면이 디리클레 면이고 $f$가 홀함수이며 $\alpha = -\beta$라 하자. $v_0 : \overline{\mathsf{B}} \to [\alpha, \beta]$가 연속이고 디리클레 면에서 $0$이면, 그 연장 $u_0 = v_0^\sharp$([[reflection-method-for-reaction-diffusion|반사법]]의 것)에 대하여 $u$와 $\mathsf{S}_k^ju_0$을 $\overline{\mathsf{B}}$로 제한한 것은 상자의 문제의 해와, 상자의 열흐름으로 만든 스트랭 분할의 값이다. 그래서 $v_0^\sharp$이 (1)의 조건을 만족하면 상자에서도 오차는 $Ck^2$ 이하이다.
:::

:::english
Let $n$ be a natural number and $f : \mathbb{R} \to \mathbb{R}$ four times continuously differentiable. Consider the reaction-diffusion equation $\partial_tu = \operatorname{lap} u + f(u)$ on $\mathbb{R}^n$. The heat flow $\mathsf{H}_t$ is that of the entry on mild solutions and the flow $\mathsf{N}_t$ of the reaction alone that of the entry on Lie splitting. For $k > 0$ put $\mathsf{S}_k\varphi = \mathsf{H}_{k/2}\,\mathsf{N}_k\,\mathsf{H}_{k/2}\,\varphi$. The method that takes $\mathsf{S}_k^ju_0$ as the approximation at time $t_j = jk$ is called **Strang splitting**: half a step of diffusion, one step of reaction, half a step of diffusion. In this entry $\mathsf{S}_k$ means this map, and one step of Lie splitting is written $\mathsf{N}_k\mathsf{H}_k$.

Let $\alpha \le \beta$ and $f(\alpha) \ge 0 \ge f(\beta)$. Let $u_0 : \mathbb{R}^n \to \mathbb{R}$ be continuous with values in $[\alpha, \beta]$ and let $u$ be the solution with initial value $u_0$; it exists for all times. The following hold.

1. (**The error is proportional to the square of the step**) Let $u_0$ be three times continuously differentiable with all partial derivatives of orders one to three bounded by $D$. For $T > 0$ there is a real number $C$, depending only on $n$, $f$, $\alpha$, $\beta$, $T$, $D$, such that for $k > 0$ and $t_j \le T$
   $$
   \sup_{x \in \mathbb{R}^n} |(\mathsf{S}_k^ju_0)(x) - u(x, t_j)| \le Ck^2.
   $$
   Without the assumptions on $\alpha$, $\beta$: if $u_0$ is bounded and satisfies the condition above and the solution exists on $[0, T]$, there are $C$ and $k_0 > 0$ such that for $0 < k \le k_0$ the function $\mathsf{S}_k^ju_0$ is defined and the same inequality holds.
2. (**Kept for every step size**) For every $k > 0$, $\mathsf{S}_k$ maps bounded continuous functions with values in $[\alpha, \beta]$ to such functions and preserves order. In particular, if $f(s) = s - s^3$ and $|u_0| \le 1$, then $|\mathsf{S}_k^ju_0| \le 1$ for all $k$ and $j$.
3. (**Relation to Lie splitting**) For continuous $\varphi$ with values in $[\alpha, \beta]$ and $j \ge 1$
   $$
   \begin{aligned}
   &\mathsf{S}_k^j\varphi = \mathsf{H}_{k/2}(\mathsf{N}_k\mathsf{H}_k)^{j-1}\mathsf{N}_k\mathsf{H}_{k/2}\varphi, \\
   &\mathsf{S}_k^j\mathsf{H}_{k/2}\varphi = \mathsf{H}_{k/2}(\mathsf{N}_k\mathsf{H}_k)^j\varphi.
   \end{aligned}
   $$
   Hence, if $V = \mathsf{N}_k\mathsf{H}_kV$, then $W = \mathsf{H}_{k/2}V$ satisfies $\mathsf{S}_kW = W$; and if $\mathsf{S}_kW = W$, then $V = \mathsf{N}_k\mathsf{H}_{k/2}W$ satisfies $V = \mathsf{N}_k\mathsf{H}_kV$ and $W = \mathsf{H}_{k/2}V$.
4. (**Boxes**) Let $\mathsf{B}$ be an open box, and let either all faces be Neumann faces, or all faces be Dirichlet faces, $f$ odd and $\alpha = -\beta$. If $v_0 : \overline{\mathsf{B}} \to [\alpha, \beta]$ is continuous and zero on Dirichlet faces, then for its extension $u_0 = v_0^\sharp$ of the entry on the reflection method the restrictions of $u$ and $\mathsf{S}_k^ju_0$ to $\overline{\mathsf{B}}$ are the solution of the box problem and the values of Strang splitting formed with the heat flow of the box. So if $v_0^\sharp$ satisfies the condition of (1), the error on the box is at most $Ck^2$ as well.
:::

## 직관

리 분할은 먼저 섞고 나중에 반응시킵니다. 순서를 뒤집은 방법은 오차가 반대쪽으로 생깁니다. 그러면 섞는 일을 반으로 갈라 앞뒤에 놓으면 두 오차가 지워지지 않을까요? 스트랭 분할은 이 생각을 그대로 옮긴 것이고, 걸음에 비례하는 오차가 실제로 지워집니다.

지워지는 모습은 증명에서 그대로 보입니다. 한 걸음 안의 시각 $s$에서 방정식에 남는 어긋남은 두 항의 차입니다. 하나는 반응시킨 뒤 반걸음 섞는 데서 오고, 다른 하나는 섞은 뒤 반응시키는 데서 옵니다. 둘 다 처음에는 $\frac{s}{2}f''(\varphi)\lVert \operatorname{grad}\varphi \rVert^2$만큼 자라므로 차에는 $s^2$에 비례하는 것만 남습니다.

정확도를 올리는 값은 거의 들지 않습니다. 뒤의 반걸음과 다음 걸음의 앞 반걸음은 모두 확산이므로 합쳐서 한 걸음으로 풀면 됩니다. 그러면 도중의 계산은 리 분할과 똑같고, 맨 처음과 맨 끝에서만 반걸음을 따로 풉니다. (3)이 그 말입니다. 리 분할의 큰 오차는 사실 결과를 반걸음 어긋난 곳에서 읽은 데서 온 셈입니다.

대신 처음 값이 더 매끄러워야 하고, 벽에서도 조건이 있습니다. 한 걸음 안에서 생기는 어긋남이 작다는 것을 보이려면 셋째 도함수까지 필요합니다.

## 증명

:::idea
$V(x, s) = \mathsf{H}_{s/2}\mathsf{N}_s\mathsf{H}_{s/2}\varphi$가 방정식에 남기는 양을 정확히 구한다. 그것은 확산과 반응의 순서를 바꾼 차이 둘의 차이고, $s$에 비례하는 부분이 서로 지워진다.
:::

:::hint
$\mathsf{H}_\sigma f(p) - f(\mathsf{H}_\sigma p)$는 $0 \le \tau \le \sigma$에서 $\mathsf{H}_{\sigma - \tau}f(\mathsf{H}_\tau p)$의 두 끝의 차이다. $\tau$로 미분해 보라.
:::

:::hint
$\eta$가 두 번 연속미분가능하고 도함수가 유계이면 $\mathsf{H}_t\eta - \eta$의 크기는 $t\sup|\operatorname{lap}\eta|$ 이하이다.
:::

:::proof
**(2), (3), (4).** $\mathsf{H}_t$와 $\mathsf{N}_k$는 순서와 $[\alpha, \beta]$를 지킨다(적분방정식의 해의 (가). $\mathsf{N}_k$는 온 공간의 상수함수에 리 분할의 (2)를 쓴 것이다. 상수는 확산으로 바뀌지 않는다). 합성도 그렇다. $f(s) = s - s^3$이면 $f(-1) = f(1) = 0$이므로 $\alpha = -1$, $\beta = 1$로 둔다. (3)의 두 식은 $\mathsf{H}_{k/2}\mathsf{H}_{k/2} = \mathsf{H}_k$를 써서 괄호를 다시 묶은 것이다. $V = \mathsf{N}_k\mathsf{H}_kV$이면 둘째 식을 $j = 1$로 써서 $\mathsf{S}_kW = \mathsf{H}_{k/2}V = W$이다. $\mathsf{S}_kW = W$이고 $V = \mathsf{N}_k\mathsf{H}_{k/2}W$이면 $\mathsf{H}_{k/2}V = \mathsf{S}_kW = W$이고, $\mathsf{N}_k\mathsf{H}_kV = \mathsf{N}_k\mathsf{H}_{k/2}W = V$이다.

(4)에서 해의 주장은 반사법의 (1), (2)이다. 상자의 열흐름은 $f = 0$일 때의 해이므로 역시 $\mathbb{R}^n$의 열흐름의 제한이고, $\mathsf{N}_k$는 점마다 쓰는 것이며 $f$가 홀함수이면 $\mathsf{N}_k(-q) = -\mathsf{N}_k(q)$이므로 연장과 순서를 바꿀 수 있다.

**(1)의 준비.** 먼저 $\alpha$, $\beta$에 대한 가정이 있는 경우를 본다. $\alpha = \beta$이면 모두 상수이므로 $\alpha < \beta$라 하자. $\mathcal{L} = \max_{[\alpha, \beta]}|f'|$이고 $k \le T$이다($j = 0$이면 보일 것이 없다). $C$는 $n$, $f$, $\alpha$, $\beta$, $T$, $D$만으로 정해지는 수를 나타내고 자리마다 다를 수 있다. 크기가 $C s^i$ 이하인 것을 $O(s^i)$로 쓴다. 함수의 편도함수가 **셋째까지 유계**라는 것은 세 번 연속미분가능하고 길이 $1$, $2$, $3$의 모든 편도함수가 유계라는 뜻이다. 편도함수의 순서는 [[symmetry-of-mixed-partial-derivatives|바꾸어도 된다]].

*열흐름과 미분.* $y = \sqrt{\sigma}\,z$로 바꾸면 $\sigma \ge 0$에서
$$
\begin{aligned}
&(\mathsf{H}_\sigma\eta)(x) \\
&\ = \int_{\mathbb{R}^n} \mathsf{K}^n_{4\pi}(z)\,\eta(x - \sqrt{\sigma}\,z)\,dz
\end{aligned} \quad (\mathrm{a})
$$
이다. $\mathsf{K}^n_{4\pi}$는 [[heat-kernel-on-rn|ℝⁿ 의 열핵]]이고 적분은 $1$이다. $\eta$와 그 편도함수가 유계이고 연속이면 피적분함수들은 $\mathsf{K}^n_{4\pi}$의 상수배로 지배되므로, [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)과 (3)에 의해 $x$에 대한 미분을 적분 안에 넣을 수 있다. 곧 $\partial_i\mathsf{H}_\sigma\eta = \mathsf{H}_\sigma\partial_i\eta$이고 차수가 높은 것도 같다. 특히 $\mathsf{H}_\sigma$는 편도함수의 상한을 키우지 않는다. $\sigma > 0$이면 $\partial_\sigma\mathsf{H}_\sigma\eta = \operatorname{lap}\mathsf{H}_\sigma\eta$이므로([[initial-value-problem-on-rn|ℝⁿ 의 초깃값 문제와 매끄러워짐]]의 (1)) $\eta$의 둘째까지의 편도함수가 유계이고 연속일 때
$$
\begin{aligned}
&\mathsf{H}_\sigma\eta - \eta = \int_0^\sigma \mathsf{H}_r\operatorname{lap}\eta\,dr, \\
&|\mathsf{H}_\sigma\eta - \eta| \le \sigma\sup|\operatorname{lap}\eta|
\end{aligned} \quad (\mathrm{b})
$$
이다. $r$의 함수 $\mathsf{H}_r\operatorname{lap}\eta$가 $[0, \sigma]$에서 연속이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리]]를 $[\varepsilon, \sigma]$에 쓰고 $\varepsilon \to 0$으로 보낸 것이다.

*움직이는 함수에 쓴 열흐름.* $I$가 열린구간이거나 오른쪽 끝을 품는 구간이고, $g : \mathbb{R}^n \times I \to \mathbb{R}$와 $\partial_sg$, $\partial_ig$, $\partial_i\partial_jg$가 모두 있고 연속이며 $I$의 닫힌 부분구간마다 유계라 하자. $\sigma : I \to (0, \infty)$가 연속미분가능하면
$$
\begin{aligned}
&\partial_s\bigl( \mathsf{H}_{\sigma(s)}g(\cdot, s) \bigr) \\
&\ = \mathsf{H}_{\sigma(s)}\bigl( \sigma'(s)\operatorname{lap} g(\cdot, s) \\
&\qquad\quad + \partial_sg(\cdot, s) \bigr)
\end{aligned} \quad (\mathrm{c})
$$
이고 오른쪽은 $(x, s)$에 대하여 연속이다. 실제로 $x$를 고정하고 두 변수의 함수 $\Gamma(\sigma, s) = (\mathsf{H}_\sigma g(\cdot, s))(x)$를 보면 $\partial_\sigma\Gamma = (\mathsf{H}_\sigma\operatorname{lap} g(\cdot, s))(x)$이고, 매개변수 적분의 (4)에 의해 $\partial_s\Gamma = (\mathsf{H}_\sigma\partial_sg(\cdot, s))(x)$이다. 둘은 (a)와 매개변수 적분의 (1)에 의해 $(x, \sigma, s)$에 대하여 연속이므로 [[chain-rule-for-total-derivative|연쇄 법칙]]을 쓸 수 있다. $I$의 오른쪽 끝에서는 왼쪽 미분계수이다.

*반응의 흐름.* 리 분할의 (7)의 (i)에 의해 $\mathsf{N}_s(q)$는 $(s, q)$의 함수로 $[0, \infty) \times [\alpha, \beta]$를 품는 어떤 열린집합에서 네 번 연속미분가능하다. $\mathsf{N}_0(q) = q$이므로 $q \in [\alpha, \beta]$, $0 \le s \le T$에서, 콤팩트 집합에서 유계인 $\partial_s\mathsf{N}_s$, $\partial_s\mathsf{N}_s'$, $\partial_s\mathsf{N}_s''$, $\partial_s\mathsf{N}_s'''$에 [[mean-value-theorem|평균값 정리]]를 쓰면
$$
\begin{gathered}
\mathsf{N}_s(q) - q,\ \ \mathsf{N}_s'(q) - 1, \\
\mathsf{N}_s''(q),\ \ \mathsf{N}_s'''(q)\ \text{는 } O(s)
\end{gathered} \quad (\mathrm{d})
$$
이다. 또 $0 < \mathsf{N}_s'(q) \le e^{\mathcal{L}s}$이고, 같은 곳의 식
$$
\begin{aligned}
&\mathsf{N}_s''(q) = \mathsf{N}_s'(q) \\
&\quad \cdot \int_0^s f''(\mathsf{N}_r(q))\,\mathsf{N}_r'(q)\,dr
\end{aligned}
$$
에 (d)와 $|f''(\mathsf{N}_r(q)) - f''(q)| = O(r)$를 넣으면
$$
\mathsf{N}_s''(q) = sf''(q) + O(s^2) \quad (\mathrm{e})
$$
이다.

**반복해도 도함수는 눌려 있다.** $\varphi_j = \mathsf{S}_k^ju_0$이라 하자. $\varphi_j$의 편도함수는 셋째까지 유계이고, $t_j \le T$이면 그 상한을 $j$와 $k$에 따르지 않는 $C$로 잡을 수 있음을 보인다. $\mathsf{H}_{k/2}$는 상한을 키우지 않으므로 $\mathsf{N}_k$만 보면 된다. $\psi$의 값이 $[\alpha, \beta]$에 들면 연쇄 법칙에 의해
$$
\begin{aligned}
\partial_i\mathsf{N}_k(\psi) &= \mathsf{N}_k'\,\partial_i\psi, \\
\partial_i\partial_l\mathsf{N}_k(\psi) &= \mathsf{N}_k'\,\partial_i\partial_l\psi \\
&\quad + \mathsf{N}_k''\,\partial_i\psi\,\partial_l\psi
\end{aligned}
$$
이고 $\partial_i\partial_l\partial_m\mathsf{N}_k(\psi)$는 $\mathsf{N}_k'\,\partial_i\partial_l\partial_m\psi$에, $\mathsf{N}_k''$에 첫째와 둘째 편도함수의 곱 셋의 합을 곱한 것과, $\mathsf{N}_k'''\,\partial_i\psi\,\partial_l\psi\,\partial_m\psi$를 더한 것이다($\mathsf{N}_k'$ 등은 $\psi$에서의 값이다). $\varphi_j$의 첫째, 둘째, 셋째 편도함수의 상한을 $a_j$, $b_j$, $c_j$라 하면 첫 식에서 $a_{j+1} \le e^{\mathcal{L}k}a_j$이므로 $a_j \le e^{\mathcal{L}T}D$이다. 이것과 (d)를 둘째 식에 넣으면 $b_{j+1} \le e^{\mathcal{L}k}b_j + Ck$이고, 귀납으로
$$
b_j \le e^{\mathcal{L}t_j}(D + Ct_j) \le C
$$
이다. 셋째 식에 같은 말을 쓰면 $c_{j+1} \le e^{\mathcal{L}k}c_j + Ck$이고 $c_j \le C$이다.

**한 걸음이 남기는 양.** $\varphi$의 값이 $[\alpha, \beta]$에 들고 편도함수가 셋째까지 $C$ 이하라 하자. $0 \le s \le k$에서
$$
\begin{gathered}
\sigma = \tfrac{s}{2}, \quad w = \mathsf{H}_\sigma\varphi, \\
p = \mathsf{N}_s(w), \quad V = \mathsf{H}_\sigma p
\end{gathered}
$$
로 둔다. 모두 $(x, s)$의 함수이고 $V(\cdot, 0) = \varphi$, $V(\cdot, k) = \mathsf{S}_k\varphi$이다. 위에서 본 것에 의해 $w(\cdot, s)$, $p(\cdot, s)$의 편도함수도 셋째까지 $C$ 이하이다. $s > 0$에서 $\partial_sw = \frac{1}{2}\operatorname{lap} w$이므로
$$
\begin{aligned}
\partial_sp &= f(p) + \tfrac{1}{2}\mathsf{N}_s'(w)\operatorname{lap} w, \\
\operatorname{lap} p &= \mathsf{N}_s'(w)\operatorname{lap} w \\
&\quad + \mathsf{N}_s''(w)\lVert \operatorname{grad} w \rVert^2
\end{aligned}
$$
이고, 따라서
$$
\begin{aligned}
\partial_sp &= f(p) + \tfrac{1}{2}\operatorname{lap} p \\
&\quad - \tfrac{1}{2}\mathsf{N}_s''(w)\lVert \operatorname{grad} w \rVert^2
\end{aligned}
$$
이다. (c)를 $I = (0, k]$, $g = p$, $\sigma(s) = \frac{s}{2}$로 쓰면
$$
\begin{aligned}
&\varrho = \partial_sV - \operatorname{lap} V - f(V) \\
&\ = \mathsf{H}_\sigma\bigl( \partial_sp - \tfrac{1}{2}\operatorname{lap} p \bigr) - f(\mathsf{H}_\sigma p) \\
&\ = \mathsf{H}_\sigma f(p) - f(\mathsf{H}_\sigma p) \\
&\quad - \tfrac{1}{2}\mathsf{H}_\sigma\bigl( \mathsf{N}_s''(w)\lVert \operatorname{grad} w \rVert^2 \bigr)
\end{aligned} \quad (\mathrm{f})
$$
이다.

**순서를 바꾼 차이.** $s$를 고정하고 $0 \le \tau \le \sigma$에서 $z_\tau = \mathsf{H}_\tau p$라 하자. $z_\tau$는 $\tau > 0$에서 열방정식의 해이므로 $(\partial_\tau - \operatorname{lap})f(z_\tau) = -f''(z_\tau)\lVert \operatorname{grad} z_\tau \rVert^2$이다. (c)를 $I = (0, \sigma)$와 $\sigma - \tau$에 쓰면
$$
\begin{aligned}
&\partial_\tau\bigl( \mathsf{H}_{\sigma - \tau}f(z_\tau) \bigr) \\
&\quad = -\mathsf{H}_{\sigma - \tau}\bigl( f''(z_\tau)\lVert \operatorname{grad} z_\tau \rVert^2 \bigr)
\end{aligned}
$$
이다. (a)에 의해 $\mathsf{H}_{\sigma - \tau}f(z_\tau)$는 $[0, \sigma]$에서 연속이므로 적분하면
$$
\begin{aligned}
&\mathsf{H}_\sigma f(p) - f(\mathsf{H}_\sigma p) \\
&\ = \int_0^\sigma \mathsf{H}_{\sigma - \tau}\bigl( f''(z_\tau) \\
&\qquad\quad \cdot \lVert \operatorname{grad} z_\tau \rVert^2 \bigr)d\tau
\end{aligned} \quad (\mathrm{g})
$$
이다.

**일차항이 지워진다.** $\psi = f''(\varphi)\lVert \operatorname{grad}\varphi \rVert^2$으로 두자. $f$는 네 번, $\varphi$는 세 번 연속미분가능하고 편도함수가 유계이므로 $\psi$는 두 번 연속미분가능하고 둘째까지의 편도함수는 $C$ 이하이다. (b)에 의해 $0 \le r \le \sigma$이면 $\mathsf{H}_r\psi = \psi + O(s)$이다. 또 (b)를 $\varphi$, $\partial_i\varphi$, $p$, $\partial_ip$에 쓰고 (d)를 쓰면
$$
\begin{aligned}
w &= \varphi + O(s), \\
\partial_iw &= \partial_i\varphi + O(s), \\
p &= w + O(s), \\
\partial_ip &= \mathsf{N}_s'(w)\,\partial_iw = \partial_iw + O(s), \\
z_\tau &= p + O(s), \\
\partial_iz_\tau &= \partial_ip + O(s)
\end{aligned}
$$
이다. $\operatorname{lap}\partial_i\varphi$와 $\operatorname{lap}\partial_ip$의 한계에 셋째 편도함수가 쓰였다. 따라서 $f''(z_\tau)\lVert \operatorname{grad} z_\tau \rVert^2 = \psi + O(s)$이고, (g)의 오른쪽은 $\sigma\psi + O(s^2) = \frac{s}{2}\psi + O(s^2)$이다. 한편 (e)에 의해
$$
\begin{aligned}
&\tfrac{1}{2}\mathsf{N}_s''(w)\lVert \operatorname{grad} w \rVert^2 \\
&\quad = \tfrac{s}{2}f''(w)\lVert \operatorname{grad} w \rVert^2 + O(s^2) \\
&\quad = \tfrac{s}{2}\psi + O(s^2)
\end{aligned}
$$
이고, $\mathsf{H}_\sigma$를 쓰면 $\frac{s}{2}\mathsf{H}_\sigma\psi + O(s^2) = \frac{s}{2}\psi + O(s^2)$이다. (f)에 넣으면
$$
|\varrho(x, s)| \le C_1s^2 \quad (0 < s \le k)
$$
이다.

**오차를 더하기.** $V$는 $\mathbb{R}^n \times [0, k]$에서 연속이고 값이 $[\alpha, \beta]$에 들며, (c)에 의해 $s > 0$에서 필요한 도함수가 모두 있고 연속이다. 리 분할의 (7)의 (ii)를 $v = V$, $\rho(s) = C_1s^2$, $z_0 = 0$으로 쓸 수 있다. $\int_0^k e^{\mathcal{L}(k - r)}C_1r^2\,dr \le e^{\mathcal{L}k}\frac{C_1k^3}{3}$이므로, $\varphi$에서 출발한 해의 시각 $k$의 값을 $\mathsf{E}_k\varphi$로 쓰면
$$
\sup|\mathsf{S}_k\varphi - \mathsf{E}_k\varphi| \le Ck^3
$$
이다. 같은 것을 한 해와 $\rho = 0$에 쓰면 $\sup|\mathsf{E}_k\varphi - \mathsf{E}_k\psi| \le e^{\mathcal{L}k}\sup|\varphi - \psi|$이다. $\varphi = \varphi_j$로 쓰면 $E_j = \sup|\varphi_j - u(\cdot, t_j)|$는
$$
E_{j+1} \le e^{\mathcal{L}k}E_j + Ck^3, \quad E_0 = 0
$$
을 만족하고, 귀납으로 $E_j \le jCk^3e^{\mathcal{L}t_j} \le CTe^{\mathcal{L}T}k^2$이다.

**범위의 가정이 없는 경우.** $[0, T]$에서 $|u| \le M$이라 하자. [[smooth-bump-functions|이음 함수]]로 $[-(M + 1), M + 1]$에서 $1$이고 $|s| \ge M + 2$에서 $0$이며 값이 $0$과 $1$ 사이인 매끄러운 $\chi$를 만들고 $\widetilde{f} = \chi f$라 하자. $\alpha = -(M + 2)$, $\beta = M + 2$에서 $\widetilde{f} = 0$이고 $u$는 $\widetilde{f}$의 방정식의 해이므로, 위에서 보인 것에 의해 $\widetilde{f}$로 만든 값의 오차는 $Ck^2$ 이하이다. $A_0 = \max|\widetilde{f}|$이고 $Ck_0^2 + A_0k_0 \le 1$이라 하자. $k \le k_0$이면 $\widetilde{f}$로 만든 값의 크기는 $M + Ck^2$ 이하이고, 확산은 이 크기를 키우지 않으며, 반응의 단계에서 움직이는 거리는 $A_0k$ 이하이다. 그래서 반응의 단계를 거치는 값은 줄곧 $[-(M + 1), M + 1]$에 머물고 거기서 $\widetilde{f} = f$이다. 귀납으로 두 반응항으로 만든 값은 같다.
:::

## 예시와 반례

:::example[로지스틱 방정식에서 두 분할 견주기]
$f(s) = s(1 - s)$, 구간 $(0, \pi)$의 노이만 문제, $u_0 = 0.5 + 0.4\cos x$입니다. 짝함수로 넓힌 $u_0$은 같은 식이고 매끄러우므로 (4)와 (1)을 쓸 수 있습니다. $t = 1$에서 가장 큰 오차는 다음과 같습니다.

| $k$ | 리 분할 | 스트랭 분할 |
|---|---|---|
| $\frac{1}{10}$ | $3.20 \times 10^{-3}$ | $6.75 \times 10^{-5}$ |
| $\frac{1}{20}$ | $1.62 \times 10^{-3}$ | $1.69 \times 10^{-5}$ |
| $\frac{1}{40}$ | $8.18 \times 10^{-4}$ | $4.22 \times 10^{-6}$ |
| $\frac{1}{80}$ | $4.11 \times 10^{-4}$ | $1.05 \times 10^{-6}$ |

$k$를 반으로 줄이면 왼쪽은 반, 오른쪽은 $4$분의 $1$이 됩니다. 걸음마다 하는 일은 거의 같습니다.
:::

:::example[멈춘 모양은 얼마나 어긋나는가]
$f(s) = s(1 - s)$, 구간 $(0, 5)$의 디리클레 문제에서 양의 정상해의 최댓값은 약 $0.698967$입니다. 두 분할을 멈출 때까지 되풀이한 모양의 최댓값입니다.

| $k$ | 리 분할 | 스트랭 분할 |
|---|---|---|
| $0.4$ | $0.73900$ | $0.698655$ |
| $0.2$ | $0.71951$ | $0.698898$ |
| $0.1$ | $0.70937$ | $0.698951$ |

(3)의 계산은 괄호를 다시 묶는 것뿐이므로 상자의 열흐름에서도 성립합니다. 오른쪽의 모양은 왼쪽의 모양을 반걸음 확산시킨 것이고, 계산에서도 둘은 반올림 오차까지 같습니다. 리 분할의 결과를 마지막에 반걸음만 확산시켜도 훨씬 나은 모양을 얻습니다.

이 $f$는 홀함수가 아니므로 디리클레 상자에 대한 (4)는 쓸 수 없습니다. 표의 숫자는 이 경우에도 이차로 줄어드는 듯 보이지만, 이 항목에서 증명한 것은 아닙니다.
:::

:::counterexample[벽에서 반응이 꺼지지 않으면 정확도가 떨어진다]
구간 $(0, \pi)$에서 끝값이 $0$이고 $f(s) = 1$, $u_0 = 0$이라 합시다. 반응은 벽에서도 값을 $k$만큼 올리고, 다음 확산이 그것을 한순간에 $0$으로 끌어내립니다. $t = 1$에서 스트랭 분할의 오차를 쟀습니다.

| $k$ | 가장 큰 오차 | 가운데에서의 오차 |
|---|---|---|
| $\frac{1}{10}$ | $7.27 \times 10^{-3}$ | $1.89 \times 10^{-4}$ |
| $\frac{1}{20}$ | $3.65 \times 10^{-3}$ | $4.88 \times 10^{-5}$ |
| $\frac{1}{40}$ | $1.83 \times 10^{-3}$ | $1.22 \times 10^{-5}$ |
| $\frac{1}{80}$ | $9.13 \times 10^{-4}$ | $3.05 \times 10^{-6}$ |

가운데에서는 오차가 이차로 줄지만 가장 큰 오차는 일차로 줄 뿐이고, 벽에서 $\frac{1}{2}\sqrt{k}$쯤 떨어진 곳에서 나옵니다. $f$가 상수이고 온 공간이라면 분할은 정확하므로, 이 오차는 오로지 벽에서 온 것입니다. (4)에서 $f(0) = 0$인 경우만 다룬 까닭입니다.
:::

:::counterexample[에너지가 조금 늘 수 있다]
$f(s) = s - s^3$이고 구간 $(0, 10)$의 노이만 문제라 합시다. $-1$과 $1$ 가까이를 잇는 정상해의 에너지 $\int \bigl( \frac{1}{2}(\partial_xu)^2 - F(u) \bigr)dx$는 약 $-1.557199$입니다. 거기서 $k = 0.5$로 한 걸음 가면 약 $-1.557051$로 늘고, 되풀이하면 약 $-1.556935$에서 멈춥니다. 리 분할보다는 훨씬 덜 늘지만 줄어드는 것은 아닙니다. 출처로 적은 스트랭 분할의 논문은 주기가 있는 상자에서, 모양을 조금 바꾼 에너지가 이 분할을 따라 늘지 않는다는 것을 증명합니다.
:::

## 확인 질문

:::check[$u_0$이 $[0, \pi]$에서 $0.5 + 0.1x$이고 노이만 문제를 푼다. (1)을 (4)를 거쳐 쓸 수 있는가?]
쓸 수 없습니다. 짝함수로 넓힌 $u_0^\sharp$은 $x = 0$에서 꺾이므로 미분가능하지 않습니다. 구간 안에서 아무리 매끄러워도 넓힌 함수가 세 번 연속미분가능해야 합니다. 이 $u_0$의 연장은 립시츠이므로 리 분할의 일차 어림은 쓸 수 있습니다. 스트랭 분할의 계산이 틀린다는 말은 아니고, 이 정리가 이차를 보장하지 않는다는 말입니다.
:::

:::check[백 걸음을 가는 동안 확산 문제를 몇 번 풀어야 하는가? 도중의 값을 보지 않는다면 리 분할보다 몇 번 더 많은가?]
(3)의 첫 식에서 $j = 100$이면 한 걸음 크기의 확산이 $99$번, 반걸음이 $2$번이므로 $101$번입니다. 리 분할은 $100$번이니 한 번 더 많습니다. 도중의 값을 볼 때마다 반걸음을 마저 풀어야 하므로 그때마다 한 번씩 늘어납니다.
:::
