---
title: 남은 해시 보조정리
title_en: Leftover Hash Lemma
aliases: [잔여 해시 보조정리, 난수 추출, 비밀 증폭, 씨앗이 있는 추출기, leftover hash lemma, randomness extraction, privacy amplification]
kind: theorem
field: information-theory
msc: ["94A60", "68P05"]
level: undergrad
summary: 고르지 않은 무작위 원소를 보편 해시족의 함수로 옮기면, 뽑아내는 길이가 최소 엔트로피보다 조금 짧을 때 값이 거의 고르게 퍼진다. 씨앗을 함께 보여 주어도 그렇다. 고른 분포와의 통계적 거리의 상한은 뽑아내는 길이를 두 글자 줄일 때마다 절반이 된다.
requires: [symmetric-encryption-scheme, statistical-distance, universal-hash-family, collision-probability-and-min-entropy, one-time-pad, uniform-distribution, independent-random-variables, joint-distribution, group, cauchy-schwarz-inequality, sum-over-a-finite-set, square-root-exists, real-power, natural-logarithm]
proof: full
sources:
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_12_lattices.md:348–382, #Leftoverhashlem; lec_08_hash_functions_part2.md:191–219, #randomextractorthm, #statextractorrem"
    checked: original
    note: "출처는 보편 해시족과 최소 엔트로피로 진술하고, 충돌 확률을 구한 뒤 코시–슈바르츠 부등식을 쓴다. 이 항목의 증명도 같은 길이다. 이 항목은 δ-보편인 경우를 (1)로 두고 부등식을 거리의 상한으로 바로 적는다. (4)의 암호로 쓰는 꼴은 (3)과 통계적 거리의 성질에서 끌어낸 것이다. 예 '일차 결합으로 뽑기'와 같은 꼴의 해시족을 lec_12 는 ℤ_q 위의 행렬로 쓴다. lec_08 은 무작위로 뽑은 함수에 대해 같은 계산을 하고, 서로 다른 두 입력의 값이 독립이라는 것만 썼다고 덧붙인다."
  - ref: tomamichel-schaffner-smith-renner-leftover-hashing
    loc: "Lemma 1 과 그 앞의 문단, p. 1; I절의 C, p. 3"
    checked: original
    note: "출처는 옆 정보가 있는 조건부 최소 엔트로피로 적은 고전적인 진술을 소개하고, δ-보편인 경우와 양자 정보가 옆에 있는 경우로 넓힌다. (1)의 상한은 p. 3 에 있는 δ-보편인 고전적인 경우의 식에서 최소 엔트로피의 항을 충돌 확률로 바꾼 것이다. 이 항목은 옆 정보가 없는 고전적인 경우만 다룬다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
무작위 원소와 "균등하다"는 [[symmetric-encryption-scheme|대칭 암호 체계]]의 것이고, $\operatorname{sd}$는 [[statistical-distance|통계적 거리]], $\operatorname{cp}$, $\operatorname{p}_{\max}$, $\operatorname{H}_\infty$는 [[collision-probability-and-min-entropy|충돌 확률과 최소 엔트로피]], 해시족과 $\delta$-보편, 보편은 [[universal-hash-family|보편 해시족]]의 것이다. 양수 $2$의 실수 지수의 거듭제곱은 [[real-power|실수 거듭제곱]]이다.

$(h_s)_{s \in \mathcal{S}}$가 $\mathcal{X}$에서 $\mathcal{Y}$로의 해시족이고, $S$는 $\mathcal{S}$에서 균등하며, $X$는 $S$와 독립인 $\mathcal{X}$의 무작위 원소이고, $U$는 $S$와 독립이며 $\mathcal{Y}$에서 균등하다고 하자.
$$
\Delta = \operatorname{sd}\bigl((S, h_S(X)), (S, U)\bigr)
$$
로 쓴다.

1. ($\delta$-보편) 해시족이 $\delta$-보편이고 $\delta \ge 0$이면 $|\mathcal{Y}|\bigl(\operatorname{cp}(X) + \delta\bigr) \ge 1$이고
   $$
   \begin{aligned}
   &\Delta \\
   &\le \frac{1}{2}\sqrt{|\mathcal{Y}|\bigl(\operatorname{cp}(X) + \delta\bigr) - 1}
   \end{aligned}
   $$
   이다.
2. (보편) 해시족이 보편이면
   $$
   \begin{aligned}
   \Delta &\le \frac{1}{2}\sqrt{|\mathcal{Y}|\operatorname{cp}(X)} \\
   &\le \frac{1}{2}\sqrt{|\mathcal{Y}|\operatorname{p}_{\max}(X)}
   \end{aligned}
   $$
   이다.
3. (길이로 적기) 해시족이 보편이고 $\ell$이 $0$ 이상인 정수, $k$가 실수이며 $|\mathcal{Y}| = 2^\ell$, $\operatorname{H}_\infty(X) \ge k$이면
   $$
   \Delta \le 2^{-(k - \ell)/2 - 1}
   $$
   이다.
4. (암호의 열쇠로 쓰기) $\mathcal{Y}$가 [[group|아벨군]]이고 그 연산을 $+$로 쓰면, 모든 $m_0, m_1 \in \mathcal{Y}$에서
   $$
   \begin{aligned}
   &\operatorname{sd}\bigl((S, h_S(X) + m_0), \\
   &\qquad (S, h_S(X) + m_1)\bigr) \le 2\Delta
   \end{aligned}
   $$
   이다.
:::

:::english
Let $(h_s)_{s \in \mathcal{S}}$ be a hash family from $\mathcal{X}$ to $\mathcal{Y}$, let $S$ be uniform on $\mathcal{S}$, let $X$ be a random element of $\mathcal{X}$ independent of $S$, and let $U$ be independent of $S$ and uniform on $\mathcal{Y}$. Put $\Delta = \operatorname{sd}((S, h_S(X)), (S, U))$.

1. ($\delta$-universal families) If the family is $\delta$-universal and $\delta \ge 0$, then $|\mathcal{Y}|(\operatorname{cp}(X) + \delta) \ge 1$ and $\Delta \le \frac{1}{2}\sqrt{|\mathcal{Y}|(\operatorname{cp}(X) + \delta) - 1}$.
2. (Universal families) If the family is universal, then $\Delta \le \frac{1}{2}\sqrt{|\mathcal{Y}|\operatorname{cp}(X)} \le \frac{1}{2}\sqrt{|\mathcal{Y}|\operatorname{p}_{\max}(X)}$.
3. (In terms of lengths) If the family is universal, $\ell$ is a nonnegative integer, $k$ is a real number, $|\mathcal{Y}| = 2^\ell$ and $\operatorname{H}_\infty(X) \ge k$, then $\Delta \le 2^{-(k - \ell)/2 - 1}$.
4. (Use as an encryption key) If $\mathcal{Y}$ is an abelian group written additively, then $\operatorname{sd}((S, h_S(X) + m_0), (S, h_S(X) + m_1)) \le 2\Delta$ for all $m_0, m_1 \in \mathcal{Y}$.
:::

## 직관

두 사람이 $256$글자의 비밀을 나누어 가졌는데, 그 가운데 어딘가가 새어 나갔다고 합시다. 어디가 샜는지는 모르고, 공격자가 비밀을 단번에 맞힐 확률이 $2^{-200}$ 이하라는 것만 압니다. 이 비밀을 그대로 열쇠로 쓰면 어떤 글자는 이미 알려져 있을 수 있습니다. 그런데 보편 해시로 $128$글자로 줄이면, 결과는 고르게 뽑은 $128$글자와 거리가 $2^{-37}$ 이하입니다. 남아 있던 난수가 결과 전체에 고르게 퍼진 것입니다.

함수를 고른 씨앗은 공격자에게 알려 주어도 됩니다. 정리가 $h_S(X)$만이 아니라 쌍 $(S, h_S(X))$를 다루는 까닭이 이것입니다. 그 대신 씨앗은 비밀과 독립이어야 합니다.

대가는 $k - \ell$입니다. 최소 엔트로피가 $k$인데 뽑아내는 것은 $\ell$글자이고, 그 차이가 클수록 결과가 고르게 됩니다. 두 글자를 덜 뽑을 때마다 거리의 상한이 절반이 됩니다.

증명은 두 번 뽑아 견주는 것입니다. 씨앗과 비밀을 따로 두 번 뽑아 만든 두 쌍이 같을 확률은, 고른 분포에서라면 $1/(|\mathcal{S}||\mathcal{Y}|)$입니다. 이보다 조금밖에 크지 않다면 분포가 고른 것에서 멀 수 없습니다.

## 증명

:::idea
$(S, h_S(X))$의 충돌 확률은 씨앗이 겹치고, $X$가 겹치거나 해시가 겹칠 확률이므로 $(\operatorname{cp}(X) + \delta)/|\mathcal{S}|$ 이하이다. 충돌 확률이 고른 분포의 값에 가까우면 코시–슈바르츠 부등식으로 통계적 거리가 작다.
:::

:::hint
원소 $N$개의 집합 위의 확률 $p(z)$에서 $\sum_z (p(z) - 1/N)^2$을 충돌 확률로 적어 보라.
:::

:::proof
**(1)** $Z = (S, h_S(X))$, $N = |\mathcal{S}||\mathcal{Y}|$이라 하고 $z \in \mathcal{S} \times \mathcal{Y}$에서 $p(z) = P(Z = z)$로 쓴다. $(S, U)$는 $\mathcal{S} \times \mathcal{Y}$에서 균등하다.

먼저 충돌 확률을 구한다. $(S', X')$이 $(S, X)$와 독립이고 같은 분포를 갖는다고 하자. 네 무작위 원소 $S$, $X$, $S'$, $X'$은 서로 독립이다. [[collision-probability-and-min-entropy|충돌 확률과 최소 엔트로피]]의 (1)에 의해
$$
\begin{aligned}
&\operatorname{cp}(Z) \\
&= P\bigl(S = S',\ h_S(X) = h_S(X')\bigr) \\
&= \frac{1}{|\mathcal{S}|}P\bigl(h_S(X) = h_S(X')\bigr)
\end{aligned}
$$
이다. $S'$이 $(S, X, X')$과 독립이고 균등하기 때문이다. $X$와 $X'$의 값을 $x$, $x'$으로 고정하면 $x = x'$일 때 확률은 $1$이고, $x \ne x'$일 때 $P(h_S(x) = h_S(x')) \le \delta$이다. 따라서 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (1)의 (i)에 의해
$$
\begin{aligned}
&P\bigl(h_S(X) = h_S(X')\bigr) \\
&\le P(X = X') + \delta P(X \ne X') \\
&\le \operatorname{cp}(X) + \delta
\end{aligned}
$$
이고, $\operatorname{cp}(Z) \le (\operatorname{cp}(X) + \delta)/|\mathcal{S}|$이다.

다음으로 $\sum_z p(z) = 1$이므로
$$
\begin{aligned}
&\sum_{z} \Bigl(p(z) - \frac{1}{N}\Bigr)^2 \\
&= \operatorname{cp}(Z) - \frac{2}{N} + \frac{1}{N} \\
&= \operatorname{cp}(Z) - \frac{1}{N}
\end{aligned}
$$
이다. 합은 $\mathcal{S} \times \mathcal{Y}$의 원소 $N$개에 대한 것이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)를 두 열 $|p(z) - 1/N|$과 $1$에 쓰면
$$
\begin{aligned}
(2\Delta)^2 &= \Bigl(\sum_{z} \Bigl|p(z) - \frac{1}{N}\Bigr|\Bigr)^2 \\
&\le N\Bigl(\operatorname{cp}(Z) - \frac{1}{N}\Bigr) \\
&= N\operatorname{cp}(Z) - 1 \\
&\le |\mathcal{Y}|\bigl(\operatorname{cp}(X) + \delta\bigr) - 1
\end{aligned}
$$
이다. 왼쪽이 $0$ 이상이므로 오른쪽도 $0$ 이상이고, 제곱근을 잡아 $2$로 나누면 결론이다.

**(2)** $\delta = 1/|\mathcal{Y}|$을 (1)에 넣으면 근호 안은 $|\mathcal{Y}|\operatorname{cp}(X)$이다. 충돌 확률과 최소 엔트로피의 (2)에 의해 $\operatorname{cp}(X) \le \operatorname{p}_{\max}(X)$이다.

**(3)** $\operatorname{H}_\infty(X) \ge k$이면 $\ln \operatorname{p}_{\max}(X) \le -k\ln 2$이므로 $\operatorname{p}_{\max}(X) \le 2^{-k}$이다. (2)에 의해 $\Delta \le \tfrac{1}{2}\sqrt{2^{\ell - k}} = 2^{-(k - \ell)/2 - 1}$이다.

**(4)** $j \in \{0, 1\}$에 대하여 $(s, y)$를 $(s, y + m_j)$로 보내는 함수는 $\mathcal{S} \times \mathcal{Y}$에서 단사이므로 통계적 거리의 (3)의 (i)에 의해 $\operatorname{sd}((S, h_S(X) + m_j), (S, U + m_j)) = \Delta$이다. [[one-time-pad|일회용 암호표]]의 (1)에 의해 $U + m_j$는 균등하고 $S$와 독립이므로 $(S, U + m_0)$과 $(S, U + m_1)$은 같은 분포를 갖는다. 통계적 거리의 (2)의 삼각부등식으로 결론이 나온다.
:::

## 예시와 반례

:::example[일차 결합으로 뽑기]
$F$가 원소 $2^8$개의 체이고 $X$가 $F^4$의 원소 $2^{28}$개로 된 어떤 부분집합에서 균등하다고 합시다. 씨앗 $a \in F^4$의 해시 $h_a(x) = a_1x_1 + a_2x_2 + a_3x_3 + a_4x_4$는 보편이므로 (2)에 의해 $\Delta \le \tfrac{1}{2}\sqrt{2^8 \cdot 2^{-28}} = 2^{-11}$입니다. 부분집합이 무엇인지는 몰라도 됩니다.
:::

:::counterexample[씨앗 없이 정해진 함수 하나]
$n \ge 1$이고 $f : \{0, 1\}^n \to \{0, 1\}$이 어떤 함수라 합시다. 두 값 가운데 하나는 $2^{n-1}$개 이상의 단어에서 나옵니다. $X$를 그 단어들에서 균등하게 뽑으면 $\operatorname{H}_\infty(X) \ge n - 1$인데 $f(X)$는 언제나 같은 값이고, 고른 한 글자와의 거리는 $\tfrac{1}{2}$입니다. 한 글자를 뽑는 일에서도 함수 하나로 모든 $X$를 다룰 수는 없습니다.
:::

:::counterexample[씨앗과 비밀이 독립이 아닌 경우]
$F$가 원소 $q$개의 체이고 $X$가 $F^2$에서 균등하며, $h_a(x) = a_1x_1 + a_2x_2$라 합시다. 씨앗을 $X = (x_1, x_2)$에 따라 $S = (x_2, -x_1)$로 정하면 $S$는 $F^2$에서 균등하지만 $h_S(X) = 0$이 언제나 성립합니다. 거리는 $1 - 1/q$입니다.
:::

## 확인 질문

:::check[$128$글자를 뽑으면서 거리를 $2^{-41}$ 이하로 하려면 최소 엔트로피가 얼마이면 되나요?]
(3)에서 $(k - 128)/2 + 1 \ge 41$이면 되므로 $k = 208$이면 충분합니다. 뽑는 길이보다 $80$이 큽니다.
:::

:::check[$X$가 $\mathcal{X}$에서 균등하고 $|\mathcal{Y}| = |\mathcal{X}|$이면 (2)는 무엇을 말하나요?]
$|\mathcal{Y}|\operatorname{cp}(X) = 1$이므로 $\Delta \le \tfrac{1}{2}$이라는 것만 말합니다. 최소 엔트로피를 모두 뽑으려 하면 이 정리는 결과가 거의 고르다는 것을 보장하지 않습니다. 물론 해시족이 전단사 하나로 되어 있으면 실제 거리는 $0$입니다.
:::
