---
title: 대입의 합성
title_en: Composition of Substitutions
aliases: [대입의 합성 법칙, 드브라윈 지표의 대입 보조정리, 이름 바꾸기의 합성, composition of substitutions, substitution lemma for de Bruijn terms, fusion laws]
kind: theorem
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 람다 항에 이름 바꾸기나 대입을 잇달아 하는 것은 합성한 것을 한 번 하는 것과 같다. 그래서 항에 대한 등식을 증명하는 일이 변수마다의 등식을 확인하는 일로 바뀐다. 대입한 뒤에 다른 대입을 하는 것과 순서를 바꾼 것을 견주는 등식, 한 칸 밀었다가 넣으면 처음 항이 된다는 등식, 추상화 여러 겹 안에서의 대입의 값을 얻는다.
requires: [renaming-and-simultaneous-substitution, lambda-term, function-composition, injective-surjective-bijective, recursion-theorem]
proof: full
sources:
  - ref: plfa
    loc: "Substitution 장, src/plfa/part2/Substitution.lagda.md, 정리 rename-subst-ren(448), sub-id(574), compose-rename(655), commute-subst-rename(677), sub-sub(777), rename-subst(813), subst-zero-exts-cons(860), subst-commute(900), rename-subst-commute(940)"
    checked: original
    note: "(1)–(6)은 출처의 rename-subst-ren, sub-id, compose-rename, rename-subst, commute-subst-rename, sub-sub, subst-commute, rename-subst-commute 에 대응하고, (7)의 첫 등식은 subst-zero-exts-cons 를 항에 적용한 꼴이다. 이름 바꾸기끼리의 합성에서 시작해 대입 뒤의 이름 바꾸기를 거쳐 대입끼리의 합성을 증명하는 것은 출처와 같다. 다만 (3)을 출처는 대입끼리의 합성에서 끌어내고, 이 항목은 그보다 먼저 귀납법으로 증명해 (5)에 쓴다. 출처는 유형과 맥락이 붙은 항에서 증명하고 함수의 외연성을 공리로 가정하지만(57행), 이 항목에서 함수의 같음은 모든 수에서 값이 같다는 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 출처 메모의 증명 순서와 다른 항목과 겹치는 별칭을 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
이름 바꾸기 $\xi$, $\mathsf{s}$, $\xi{\uparrow}$, $\operatorname{ren}_\xi$와 대입 $\sigma$, $\sigma{\uparrow}$, $v$, $N \cdot \sigma$, $\operatorname{sub}_\sigma$, $M[N]$은 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 것이다. $\xi$, $\eta$는 이름 바꾸기, $\sigma$, $\tau$는 대입, $M$, $N$은 [[lambda-term|람다 항]]이다. $\operatorname{sub}_\tau \circ \sigma$는 $n$에서 값이 $\operatorname{sub}_\tau(\sigma(n))$인 대입이고, $\sigma \circ \xi$, $\operatorname{ren}_\xi \circ \sigma$, $\eta \circ \xi$도 [[function-composition|함수의 합성]]이다. $v \circ \xi$는 $n$에서 값이 $v_{\xi(n)}$인 대입이다. $\mathrm{id}$는 $\mathrm{id}(n) = n$인 이름 바꾸기이다.

1. (아무것도 하지 않는 대입) $\operatorname{sub}_v(M) = M$, $\operatorname{ren}_{\mathrm{id}}(M) = M$이고 $\operatorname{ren}_\xi(M) = \operatorname{sub}_{v \circ \xi}(M)$이다.
2. $\operatorname{ren}_\eta(\operatorname{ren}_\xi(M)) = \operatorname{ren}_{\eta \circ \xi}(M)$이다.
3. $\operatorname{sub}_\tau(\operatorname{ren}_\xi(M)) = \operatorname{sub}_{\tau \circ \xi}(M)$이다.
4. $\operatorname{ren}_\xi(\operatorname{sub}_\sigma(M)) = \operatorname{sub}_{\operatorname{ren}_\xi \circ \sigma}(M)$이다.
5. (합성) $\operatorname{sub}_\tau(\operatorname{sub}_\sigma(M)) = \operatorname{sub}_{\operatorname{sub}_\tau \circ \sigma}(M)$이다.
6. (넣은 뒤의 대입)
   $$
   \begin{aligned}
   &\operatorname{sub}_\tau(M[N]) \\
   &\quad = \operatorname{sub}_{\tau{\uparrow}}(M)\bigl[\operatorname{sub}_\tau(N)\bigr], \\
   &\operatorname{ren}_\xi(M[N]) \\
   &\quad = \operatorname{ren}_{\xi{\uparrow}}(M)\bigl[\operatorname{ren}_\xi(N)\bigr]
   \end{aligned}
   $$
   이다.
7. (밀기와 넣기)
   $$
   \begin{gathered}
   \operatorname{sub}_{\sigma{\uparrow}}(M)[N] = \operatorname{sub}_{N \cdot \sigma}(M), \\
   \operatorname{sub}_{N \cdot \sigma}(\operatorname{ren}_{\mathsf{s}}(M)) = \operatorname{sub}_\sigma(M), \\
   \operatorname{ren}_{\mathsf{s}}(M)[N] = M, \\
   \operatorname{ren}_{\mathsf{s}{\uparrow}}(M)[v_0] = M
   \end{gathered}
   $$
   이다.
8. $\xi$가 [[injective-surjective-bijective|단사]]이면 $\operatorname{ren}_\xi : \Lambda \to \Lambda$도 단사이다. 특히 $\operatorname{ren}_{\mathsf{s}}$는 단사이다.
9. (여러 겹 안에서) 이름 바꾸기 $\mathsf{s}_k$를 $\mathsf{s}_k(n) = n + k$로 두고, $\sigma{\uparrow}^0 = \sigma$, $\sigma{\uparrow}^{k+1} = (\sigma{\uparrow}^k){\uparrow}$로 정하며, $\xi{\uparrow}^k$도 같은 방법으로 정한다. 모든 수 $k$, $n$에서
   $$
   \begin{gathered}
   \sigma{\uparrow}^k(m) = v_m \quad (m < k), \\
   \xi{\uparrow}^k(m) = m \quad (m < k), \\
   \sigma{\uparrow}^k(k + n) = \operatorname{ren}_{\mathsf{s}_k}(\sigma(n)), \\
   \xi{\uparrow}^k(k + n) = k + \xi(n)
   \end{gathered}
   $$
   이다.
:::

:::english
The renamings $\xi$, $\mathsf{s}$, $\xi{\uparrow}$, the functions $\operatorname{ren}_\xi$, the substitutions $\sigma$, $\sigma{\uparrow}$, $v$, $N \cdot \sigma$, and $\operatorname{sub}_\sigma$, $M[N]$ are as in "renaming and simultaneous substitution". $\xi$, $\eta$ are renamings, $\sigma$, $\tau$ are substitutions, and $M$, $N$ are lambda terms. $\operatorname{sub}_\tau \circ \sigma$ is the substitution whose value at $n$ is $\operatorname{sub}_\tau(\sigma(n))$, and $\sigma \circ \xi$, $\operatorname{ren}_\xi \circ \sigma$, $\eta \circ \xi$ are also composites of functions. $v \circ \xi$ is the substitution whose value at $n$ is $v_{\xi(n)}$. $\mathrm{id}$ is the renaming with $\mathrm{id}(n) = n$.

1. (The substitution that does nothing) $\operatorname{sub}_v(M) = M$, $\operatorname{ren}_{\mathrm{id}}(M) = M$, and $\operatorname{ren}_\xi(M) = \operatorname{sub}_{v \circ \xi}(M)$.
2. $\operatorname{ren}_\eta(\operatorname{ren}_\xi(M)) = \operatorname{ren}_{\eta \circ \xi}(M)$.
3. $\operatorname{sub}_\tau(\operatorname{ren}_\xi(M)) = \operatorname{sub}_{\tau \circ \xi}(M)$.
4. $\operatorname{ren}_\xi(\operatorname{sub}_\sigma(M)) = \operatorname{sub}_{\operatorname{ren}_\xi \circ \sigma}(M)$.
5. (Composition) $\operatorname{sub}_\tau(\operatorname{sub}_\sigma(M)) = \operatorname{sub}_{\operatorname{sub}_\tau \circ \sigma}(M)$.
6. (Substitution after putting in a term)
   $$
   \begin{aligned}
   &\operatorname{sub}_\tau(M[N]) \\
   &\quad = \operatorname{sub}_{\tau{\uparrow}}(M)\bigl[\operatorname{sub}_\tau(N)\bigr], \\
   &\operatorname{ren}_\xi(M[N]) \\
   &\quad = \operatorname{ren}_{\xi{\uparrow}}(M)\bigl[\operatorname{ren}_\xi(N)\bigr].
   \end{aligned}
   $$
7. (Shifting and putting in)
   $$
   \begin{gathered}
   \operatorname{sub}_{\sigma{\uparrow}}(M)[N] = \operatorname{sub}_{N \cdot \sigma}(M), \\
   \operatorname{sub}_{N \cdot \sigma}(\operatorname{ren}_{\mathsf{s}}(M)) = \operatorname{sub}_\sigma(M), \\
   \operatorname{ren}_{\mathsf{s}}(M)[N] = M, \\
   \operatorname{ren}_{\mathsf{s}{\uparrow}}(M)[v_0] = M.
   \end{gathered}
   $$
8. If $\xi$ is injective, then $\operatorname{ren}_\xi : \Lambda \to \Lambda$ is injective. In particular $\operatorname{ren}_{\mathsf{s}}$ is injective.
9. (Under several abstractions) Let $\mathsf{s}_k$ be the renaming with $\mathsf{s}_k(n) = n + k$, put $\sigma{\uparrow}^0 = \sigma$, $\sigma{\uparrow}^{k+1} = (\sigma{\uparrow}^k){\uparrow}$, and define $\xi{\uparrow}^k$ in the same way. For all numbers $k$, $n$,
   $$
   \begin{gathered}
   \sigma{\uparrow}^k(m) = v_m \quad (m < k), \\
   \xi{\uparrow}^k(m) = m \quad (m < k), \\
   \sigma{\uparrow}^k(k + n) = \operatorname{ren}_{\mathsf{s}_k}(\sigma(n)), \\
   \xi{\uparrow}^k(k + n) = k + \xi(n).
   \end{gathered}
   $$
:::

## 직관

변수 $n$마다 무엇을 넣을지 적은 표 $\sigma$를 쓰고, 그 결과에 다시 표 $\tau$를 쓴다고 합시다. 처음부터 $n$번 칸에 "$\sigma(n)$에 $\tau$를 쓴 것"을 적은 표를 만들어 한 번에 써도 같습니다. 이것이 (5)입니다. 당연해 보이지만 추상화 안에서는 표 자체가 한 칸 밀린 것으로 바뀌므로, 밀기와 넣기의 순서를 바꾸어도 된다는 것을 먼저 알아야 합니다.

이 정리를 얻고 나면 "두 가지로 계산한 항이 같다"는 주장은 대부분 표 두 장을 견주는 일이 됩니다. (6)이 그 예입니다. 양변 모두 $M$에 표 하나를 쓴 것이고, $0$번 칸에는 둘 다 $\operatorname{sub}_\tau(N)$이, $n + 1$번 칸에는 둘 다 $\tau(n)$이 적힙니다.

(7)의 $\operatorname{ren}_{\mathsf{s}}(M)[N] = M$은 한 칸 밀어 $0$번을 비운 뒤 그 빈칸에 $N$을 넣으면 $N$은 쓰이지 않고 번호만 되돌아온다는 말입니다.

## 증명

:::idea
이름 바꾸기끼리의 합성부터 차례로, 앞의 것을 써서 뒤의 것을 증명합니다. 각 단계의 귀납에서 확인할 것은 추상화의 경우뿐이고, 그것은 "$\lambda$ 하나 안에서 본 합성"이 "안에서 본 것끼리의 합성"과 같다는 함수의 등식입니다. 그 등식은 $0$에서와 $n + 1$에서 값을 계산해 확인합니다.
:::

:::hint
(2)의 추상화 경우에 필요한 등식 $(\eta \circ \xi){\uparrow} = \eta{\uparrow} \circ \xi{\uparrow}$를 $0$과 $n + 1$에서 확인해 보세요.
:::

:::hint
(4)에 필요한 등식은 $\operatorname{ren}_{\xi{\uparrow}} \circ \sigma{\uparrow} = (\operatorname{ren}_\xi \circ \sigma){\uparrow}$입니다. $n + 1$에서 양변은 $\sigma(n)$에 이름 바꾸기를 두 번 한 것입니다. (2)와 $\xi{\uparrow} \circ \mathsf{s} = \mathsf{s} \circ \xi$를 쓰세요.
:::

:::hint
(6)과 (7)은 귀납을 다시 쓰지 않습니다. (3)과 (5)로 양변을 $\operatorname{sub}_\rho(M)$ 꼴로 만들고, 두 $\rho$의 값을 $0$과 $n + 1$에서 견줍니다.
:::

:::proof
$\operatorname{ren}$과 $\operatorname{sub}$의 등식은 이름 바꾸기와 동시 대입의 정의의 것이고, 귀납은 람다 항의 (1)의 것이다. (1)–(5)는 모든 이름 바꾸기와 대입에 대한 주장으로 두고 귀납한다. 변수와 상수의 경우는 정의의 등식에서 바로 나오고 적용의 경우는 귀납 가정에서 바로 나오므로, 추상화의 경우만 적는다. 먼저 정의에서
$$
\begin{gathered}
\xi{\uparrow} \circ \mathsf{s} = \mathsf{s} \circ \xi, \\
\sigma{\uparrow} \circ \mathsf{s} = \operatorname{ren}_{\mathsf{s}} \circ \sigma
\end{gathered}
\quad (*)
$$
이다. $n$에서의 값이 앞의 식은 양변 모두 $\xi(n) + 1$, 뒤의 식은 양변 모두 $\operatorname{ren}_{\mathsf{s}}(\sigma(n))$이다.

**(1)** $v{\uparrow}(0) = v_0$이고 $v{\uparrow}(n + 1) = \operatorname{ren}_{\mathsf{s}}(v_n) = v_{n+1}$이므로 $v{\uparrow} = v$이다. 따라서 $\operatorname{sub}_v(\lambda M) = \lambda(\operatorname{sub}_v(M)) = \lambda M$이다. 다음으로 $(v \circ \xi){\uparrow}$의 값은 $0$에서 $v_0$, $n + 1$에서 $\operatorname{ren}_{\mathsf{s}}(v_{\xi(n)}) = v_{\xi(n) + 1}$이므로 $(v \circ \xi){\uparrow} = v \circ \xi{\uparrow}$이다. 귀납 가정을 $\xi{\uparrow}$에 써서
$$
\begin{aligned}
\operatorname{ren}_\xi(\lambda M) &= \lambda(\operatorname{ren}_{\xi{\uparrow}}(M)) \\
&= \lambda(\operatorname{sub}_{v \circ \xi{\uparrow}}(M)) \\
&= \lambda(\operatorname{sub}_{(v \circ \xi){\uparrow}}(M)) \\
&= \operatorname{sub}_{v \circ \xi}(\lambda M)
\end{aligned}
$$
이다. $\xi = \mathrm{id}$이면 $v \circ \mathrm{id} = v$이므로 $\operatorname{ren}_{\mathrm{id}}(M) = \operatorname{sub}_v(M) = M$이다.

**(2)** $\eta{\uparrow}(\xi{\uparrow}(0)) = 0$이고 $\eta{\uparrow}(\xi{\uparrow}(n + 1)) = \eta{\uparrow}(\xi(n) + 1) = \eta(\xi(n)) + 1$이므로 $\eta{\uparrow} \circ \xi{\uparrow} = (\eta \circ \xi){\uparrow}$이다. 귀납 가정에 의해 $\operatorname{ren}_\eta(\operatorname{ren}_\xi(\lambda M)) = \lambda(\operatorname{ren}_{\eta{\uparrow} \circ \xi{\uparrow}}(M))$이고, 이것이 $\operatorname{ren}_{\eta \circ \xi}(\lambda M)$이다.

**(3)** $\tau{\uparrow}(\xi{\uparrow}(0)) = v_0$이고 $\tau{\uparrow}(\xi{\uparrow}(n + 1)) = \tau{\uparrow}(\xi(n) + 1) = \operatorname{ren}_{\mathsf{s}}(\tau(\xi(n)))$이므로 $\tau{\uparrow} \circ \xi{\uparrow} = (\tau \circ \xi){\uparrow}$이다. 나머지는 (2)와 같다.

**(4)** $\operatorname{ren}_{\xi{\uparrow}} \circ \sigma{\uparrow} = (\operatorname{ren}_\xi \circ \sigma){\uparrow}$를 보인다. $0$에서 양변은 $v_0$이다. $n + 1$에서는 (2)와 $(*)$에 의해
$$
\begin{aligned}
&\operatorname{ren}_{\xi{\uparrow}}(\operatorname{ren}_{\mathsf{s}}(\sigma(n))) \\
&= \operatorname{ren}_{\xi{\uparrow} \circ \mathsf{s}}(\sigma(n)) \\
&= \operatorname{ren}_{\mathsf{s} \circ \xi}(\sigma(n)) \\
&= \operatorname{ren}_{\mathsf{s}}(\operatorname{ren}_\xi(\sigma(n)))
\end{aligned}
$$
이다. 귀납 가정에 의해 $\operatorname{ren}_\xi(\operatorname{sub}_\sigma(\lambda M)) = \lambda(\operatorname{sub}_{\operatorname{ren}_{\xi{\uparrow}} \circ \sigma{\uparrow}}(M))$이고, 이것이 $\operatorname{sub}_{\operatorname{ren}_\xi \circ \sigma}(\lambda M)$이다.

**(5)** $\operatorname{sub}_{\tau{\uparrow}} \circ \sigma{\uparrow} = (\operatorname{sub}_\tau \circ \sigma){\uparrow}$를 보인다. $0$에서 양변은 $v_0$이다. $n + 1$에서는 (3), $(*)$, (4)에 의해
$$
\begin{aligned}
&\operatorname{sub}_{\tau{\uparrow}}(\operatorname{ren}_{\mathsf{s}}(\sigma(n))) \\
&= \operatorname{sub}_{\tau{\uparrow} \circ \mathsf{s}}(\sigma(n)) \\
&= \operatorname{sub}_{\operatorname{ren}_{\mathsf{s}} \circ \tau}(\sigma(n)) \\
&= \operatorname{ren}_{\mathsf{s}}(\operatorname{sub}_\tau(\sigma(n)))
\end{aligned}
$$
이다. 나머지는 (4)와 같다.

**(7)** $\operatorname{sub}_{N \cdot v} \circ \sigma{\uparrow}$의 값은 $0$에서 $\operatorname{sub}_{N \cdot v}(v_0) = N$이고, $n + 1$에서 (3)과 (1)에 의해
$$
\begin{aligned}
&\operatorname{sub}_{N \cdot v}(\operatorname{ren}_{\mathsf{s}}(\sigma(n))) \\
&= \operatorname{sub}_{(N \cdot v) \circ \mathsf{s}}(\sigma(n)) \\
&= \operatorname{sub}_v(\sigma(n)) = \sigma(n)
\end{aligned}
$$
이다. $(N \cdot v) \circ \mathsf{s} = v$는 정의이다. 따라서 이 대입은 $N \cdot \sigma$이고, (5)에 의해 첫째 등식이 성립한다. 둘째는 $(N \cdot \sigma) \circ \mathsf{s} = \sigma$와 (3)이고, 셋째는 둘째에 $\sigma = v$를 넣고 (1)을 쓴 것이다. 넷째는 (3)에 의해 왼쪽이 $\operatorname{sub}_\rho(M)$, $\rho = (v_0 \cdot v) \circ \mathsf{s}{\uparrow}$이고, $\rho(0) = v_0$, $\rho(n + 1) = (v_0 \cdot v)(n + 2) = v_{n+1}$이어서 $\rho = v$이므로 (1)에서 나온다.

**(6)** (5)에 의해 첫째 등식의 왼쪽은 $\operatorname{sub}_\rho(M)$, $\rho = \operatorname{sub}_\tau \circ (N \cdot v)$이다. $\rho(0) = \operatorname{sub}_\tau(N)$이고 $\rho(n + 1) = \operatorname{sub}_\tau(v_n) = \tau(n)$이므로 $\rho = \operatorname{sub}_\tau(N) \cdot \tau$이다. 오른쪽도 (7)의 첫째 등식에 의해 $\operatorname{sub}_{\operatorname{sub}_\tau(N) \cdot \tau}(M)$이다. 둘째 등식은 $\tau = v \circ \xi$로 둔 것이다. (1)에 의해 $\operatorname{sub}_\tau = \operatorname{ren}_\xi$이고, (1)의 증명에서 $\tau{\uparrow} = v \circ \xi{\uparrow}$이므로 $\operatorname{sub}_{\tau{\uparrow}} = \operatorname{ren}_{\xi{\uparrow}}$이다.

**(8)** $\xi$가 단사라 하자. $m = \xi(n)$인 $n$이 있으면 그 하나뿐인 $n$을, 없으면 $0$을 $\eta(m)$으로 정하면 $\eta \circ \xi = \mathrm{id}$이다. (2)와 (1)에 의해 $\operatorname{ren}_\eta(\operatorname{ren}_\xi(M)) = M$이므로 $\operatorname{ren}_\xi(M) = \operatorname{ren}_\xi(N)$이면 $M = N$이다.

**(9)** $\sigma{\uparrow}^k$와 $\xi{\uparrow}^k$는 [[recursion-theorem|재귀 정리]]로 정해진다. $k$에 대한 귀납법을 쓴다. $k = 0$이면 $m < 0$인 수 $m$은 없고 $\mathsf{s}_0 = \mathrm{id}$이므로 (1)에 의해 성립한다. $k$에서 성립한다고 하자. $\sigma{\uparrow}^{k+1}(0) = v_0$이다. $0 < m < k + 1$이면 $m = m' + 1$, $m' < k$이고 $\sigma{\uparrow}^{k+1}(m) = \operatorname{ren}_{\mathsf{s}}(v_{m'}) = v_m$이다. 또 (2)에 의해
$$
\begin{aligned}
&\sigma{\uparrow}^{k+1}(k + 1 + n) \\
&= \operatorname{ren}_{\mathsf{s}}(\sigma{\uparrow}^k(k + n)) \\
&= \operatorname{ren}_{\mathsf{s}}(\operatorname{ren}_{\mathsf{s}_k}(\sigma(n))) \\
&= \operatorname{ren}_{\mathsf{s}_{k+1}}(\sigma(n))
\end{aligned}
$$
이다. $\xi{\uparrow}^{k+1}(0) = 0$이고, $m = m' + 1$, $m' < k$이면 $\xi{\uparrow}^{k+1}(m) = m' + 1 = m$이며, $\xi{\uparrow}^{k+1}(k + 1 + n) = \xi{\uparrow}^k(k + n) + 1 = k + 1 + \xi(n)$이다.
:::

## 예시와 반례

:::example[넣은 뒤의 대입을 두 가지로 계산하기]
$M = v_0v_1$, $N = v_0$이고 $\tau(0) = \mathsf{c}_0$, $n \ge 1$에서 $\tau(n) = v_n$이라 합시다. $M[N] = v_0v_0$이므로 (6)의 왼쪽은 $\mathsf{c}_0\mathsf{c}_0$입니다. 오른쪽은 $\tau{\uparrow}(0) = v_0$, $\tau{\uparrow}(1) = \operatorname{ren}_{\mathsf{s}}(\mathsf{c}_0) = \mathsf{c}_0$이므로 $\operatorname{sub}_{\tau{\uparrow}}(M) = v_0\mathsf{c}_0$이고, 여기에 $\operatorname{sub}_\tau(N) = \mathsf{c}_0$을 넣어 역시 $\mathsf{c}_0\mathsf{c}_0$입니다.
:::

:::counterexample[밀지 않고 대입하면 같지 않다]
위의 $M$, $N$, $\tau$에서 $\tau{\uparrow}$ 대신 $\tau$를 쓰면 $\operatorname{sub}_\tau(M) = \mathsf{c}_0v_1$이고 $(\mathsf{c}_0v_1)[\mathsf{c}_0] = \mathsf{c}_0v_0$입니다. $\operatorname{sub}_\tau(M[N]) = \mathsf{c}_0\mathsf{c}_0$과 다릅니다. $M$의 $0$번은 곧 $N$이 들어올 자리이고 바깥의 $0$번은 $M$ 안에서 $1$번입니다.
:::

:::counterexample[단사가 아닌 이름 바꾸기는 다른 항을 같게 만든다]
$\xi$가 모든 수에서 $0$이면 $\operatorname{ren}_\xi(v_0v_1) = v_0v_0 = \operatorname{ren}_\xi(v_0v_0)$입니다. (8)에서 단사라는 조건이 필요합니다. 대입은 $n$마다 값이 다르더라도 단사가 아닐 수 있습니다. $\sigma(0) = v_1v_2$, $n \ge 1$에서 $\sigma(n) = v_n$이면 $\operatorname{sub}_\sigma(v_0) = v_1v_2 = \operatorname{sub}_\sigma(v_1v_2)$입니다.
:::

## 확인 질문

:::check[$\operatorname{ren}_{\mathsf{s}}(M[N])$과 $M[\operatorname{ren}_{\mathsf{s}}(N)]$은 늘 같은가?]
아닙니다. $M = v_1$이면 앞의 것은 $\operatorname{ren}_{\mathsf{s}}(v_0) = v_1$이고 뒤의 것은 $v_0$입니다. (6)에 의해 바른 식은 $\operatorname{ren}_{\mathsf{s}}(M[N]) = \operatorname{ren}_{\mathsf{s}{\uparrow}}(M)[\operatorname{ren}_{\mathsf{s}}(N)]$입니다.
:::

:::check[$M[N][P]$를 $M$에 대입을 한 번 한 것으로 쓰면 그 대입의 값은 무엇인가?]
(5)에 의해 $0$에서 $N[P]$, $1$에서 $v_0[P] = P$, $n + 2$에서 $v_{n+1}[P] = v_n$입니다. 곧 $M[N][P] = \operatorname{sub}_{N[P] \cdot (P \cdot v)}(M)$입니다.
:::
