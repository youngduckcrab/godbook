# 표기와 약속: 선형대수

강의 `linear-algebra` 의 것만 모은 파일이다. 모든 강의에 통하는 약속은 [공통 문서](../conventions.md)에 있다.

## 표기

| 뜻 | 표기 | 비고 |
|---|---|---|
| 기저에 관한 행렬 | $C_{\mathcal{B}}$, $[v]_{\mathcal{B}}$, $[T]_{\mathcal{C}\mathcal{B}}$, $[T]_{\mathcal{B}}$ | 기저는 𝒜, ℬ, 𝒞. 좌표 동형사상 C_ℬ : ℝⁿ → V (출처는 이 이름을 역방향에 쓴다), 좌표 벡터 [v]_ℬ = C_ℬ⁻¹(v), [T]_{𝒞ℬ} = [C_𝒞⁻¹ ∘ T ∘ C_ℬ] (둘째 첨자가 정의역의 기저). 차원 1 이상에서만. 닮음은 A = Q⁻¹BQ, 대각화는 A = SDS⁻¹, 대각행렬은 diag(d_1, …, d_n) |

- **랭크**는 `rank-and-nullity`, `rank-of-a-matrix` 의 별칭일 뿐이고 본문에서는 **계수**라 한다. 자유군과 피복 공간의 **랭크**(`rank-of-a-free-group`)는 자유군의 자유 기저의 원소의 개수이다.

## 증명되어 번호로 인용하는 것

선형대수에서 증명되어 진술을 번호로 인용하는 것: `real-number-arithmetic`의 (K8)–(K12) (0, 1, −a, a⁻¹ 의 유일성, 0·a = 0 과 부호 규칙, ab = 0 이면 a = 0 이거나 b = 0, 소거, 오른쪽 분배, (ab)⁻¹ = a⁻¹b⁻¹ 등); `vector-space`의 공리 (V1)–(V8); `vector-space-basic-properties`의 (B1)–(B12); `real-function-space`의 (G) (값으로 함수 정하기: 각 x ∈ X 에 Y 의 원소 r(x) 가 정해져 있으면 {(x, r(x))} 는 X 에서 Y 로의 함수); `subspace`의 (S1)–(S3), (P1)–(P5); `finite-sum-of-vectors`의 (H0)–(H7) (합의 성질, k 번째 항 떼어 내기)과 (C1)–(C6) (계수의 열에 관한 성질, 계수 끼워 넣기, 차의 규칙); `linear-combination-and-span`의 (N1)–(N4); `linear-independence`의 (I1)–(I4); `basis`의 (Q1) (빈 열이 기저인 것은 정확히 V = {0_V} 일 때), (Q2) (x + y 와 γx 의 좌표); `standard-basis`의 (1) (ℝ^X 에서 유한 합의 값은 값들의 유한 합); `linear-map`의 두 조건 (T-합), (T-배)와 성질 (T1)–(T5); `matrix`의 (7) (행렬의 크기는 하나로 정해진다); `exchange-lemma`의 (X1) (일차독립인 열의 계수는 하나뿐이다), (X2) ((μ_1 + ⋯ + μ_n)x = μ_1 x + ⋯ + μ_n x); `sequences-in-a-subspace`의 (J1)–(J4) (부분공간 W 에서 계산한 합·일차결합·생성·일차독립이 V 에서와 같다. W 의 기저인 것은 정확히 V 에서 일차독립이고 생성이 W 일 때); `dimension-of-subspace`의 (5) (부분공간 U ⊆ W 이고 W 가 유한차원이면 dim U ≤ dim W, 같으면 U = W. 부분공간의 부분공간으로 다시 제한한 구조를 거치지 않는다).
